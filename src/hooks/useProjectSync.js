import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import supabase from "../lib/supabase";
import uploadImage from "../lib/uploadImage";
import {
    collectLocalUrls,
    getContentKey,
    pageFromRow,
    replaceUrls,
    serializePage
} from "../lib/projectData";

const AUTOSAVE_DELAY_MS = 2000;
const DEFAULT_NAME = "Untitled certificate";

/*  
 * DOCU: Loads, saves, and autosaves a project's pages in Supabase.  
 * @param {object} options - Hook inputs  
 * @param {object[]} options.pages - Editor pages  
 * @param {function} options.setPages - Editor pages setter  
 * @param {string|undefined} options.projectIdParam - Project id from the URL  
 * @param {object|null} options.user - Signed-in user  
 * @param {boolean} options.isAuthLoading - True until the session is known  
 * @param {function(object[]): void} options.onLoaded - Called after a project loads  
 * @param {function(): object[]} options.onReset - Resets the editor and returns the blank pages
 * @param {boolean} [options.autosave] - False to save only when the Save button is used  
 * @returns {object} - Name, status text, loading state, and the save action  
 *  
 */
function useProjectSync({ pages, setPages, projectIdParam, user, isAuthLoading, onLoaded, onReset, autosave = true }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [projectId, setProjectId] = useState(null);
    const [projectName, setProjectName] = useState("");
    const [savedKey, setSavedKey] = useState(() => getContentKey(pages, ""));
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [failedKey, setFailedKey] = useState(null);
    const [isLoadingProject, setIsLoadingProject] = useState(Boolean(projectIdParam));
    const [loadError, setLoadError] = useState("");
    const latestRef = useRef({});
    const isSavingRef = useRef(false);
    const loadedIdRef = useRef(null);
    const userId = user ? user.id : null;
    const contentKey = useMemo(() => getContentKey(pages, projectName), [pages, projectName]);
    const isDirty = contentKey !== savedKey;

    useEffect(() => {
        latestRef.current = { pages, projectId, projectName, user, navigate, location, onLoaded, onReset };
    });

    /*  
     * DOCU: Uploads local images, saves the project and its pages, and removes pages deleted in the editor.  
     * Creates the project on the first save and moves the address to /project/:id.  
     * @returns {Promise<Object<number, string>|null>} - Database id for each page id, or null when nothing was saved  
     * 
     */
    const save = useCallback(async () => {
        const {
            pages: currentPages,
            projectId: currentId,
            projectName: currentName,
            user: currentUser,
            navigate: goTo
        } = latestRef.current;

        if (!currentUser || isSavingRef.current) {
            return null;
        }

        const startKey = getContentKey(currentPages, currentName);

        isSavingRef.current = true;
        setIsSaving(true);
        setSaveError("");

        try {
            const urlMap = new Map();

            for (const localUrl of collectLocalUrls(currentPages)) {
                urlMap.set(localUrl, await uploadImage(localUrl, currentUser.id));
            }

            const nextPages = currentPages.map((page) => ({
                ...(urlMap.size > 0 ? replaceUrls(page, urlMap) : page),
                dbId: page.dbId || crypto.randomUUID()
            }));
            const name = currentName.trim() || DEFAULT_NAME;
            let id = currentId;

            if (id) {
                const { error } = await supabase.from("projects").update({ name }).eq("id", id);

                if (error) {
                    throw error;
                }
            } else {
                const { data, error } = await supabase.from("projects").insert({ name }).select("id").single();

                if (error) {
                    throw error;
                }

                id = data.id;
                loadedIdRef.current = id;
                setProjectId(id);
            }

            const rows = nextPages.map((page, index) => ({
                id: page.dbId,
                project_id: id,
                page_order: index,
                template_id: page.templateId,
                verify_code: page.verifyCode,
                recipient_name: page.formData.recipientName.slice(0, 120),
                data: serializePage(page)
            }));
            const { error: upsertError } = await supabase.from("certificates").upsert(rows, { onConflict: "id" });

            if (upsertError) {
                throw upsertError;
            }

            const { error: deleteError } = await supabase
                .from("certificates")
                .delete()
                .eq("project_id", id)
                .not("id", "in", `(${rows.map((row) => row.id).join(",")})`);

            if (deleteError) {
                throw deleteError;
            }

            setPages((previous) => previous.map((page) => {
                const saved = nextPages.find((item) => item.id === page.id);

                if (!saved) {
                    return page;
                }

                return { ...(urlMap.size > 0 ? replaceUrls(page, urlMap) : page), dbId: saved.dbId };
            }));
            setSavedKey(getContentKey(nextPages, currentName));

            if (!currentId) {
                goTo(`/project/${id}`, { replace: true });
            }

            return Object.fromEntries(nextPages.map((page) => [page.id, page.dbId]));
        } catch (error) {
            console.error(error);
            setSaveError(error instanceof Error && error.message.startsWith("Couldn't")
                ? error.message
                : "Couldn't save your certificates. Please try again.");
            setFailedKey(startKey);

            return null;
        } finally {
            isSavingRef.current = false;
            setIsSaving(false);
        }
    }, [setPages]);

    useEffect(() => {
        if (!autosave || !userId || !projectId || !isDirty || isSaving || failedKey === contentKey) {
            return undefined;
        }

        const timer = setTimeout(save, AUTOSAVE_DELAY_MS);

        return () => clearTimeout(timer);
    }, [autosave, userId, projectId, isDirty, isSaving, failedKey, contentKey, save]);

    useEffect(() => {
        if (!isDirty) {
            return undefined;
        }

        const handleBeforeUnload = (event) => {
            event.preventDefault();
            event.returnValue = "";
        };

        window.addEventListener("beforeunload", handleBeforeUnload);

        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [isDirty]);

    /* eslint-disable react-hooks/set-state-in-effect */
    useEffect(() => {
        if (isAuthLoading) {
            return undefined;
        }

        const { navigate: goTo, location: currentLocation, onLoaded: handleLoaded, onReset: handleReset } = latestRef.current;

        if (!projectIdParam) {
            setLoadError("");
            setIsLoadingProject(false);

            if (loadedIdRef.current) {
                loadedIdRef.current = null;
                setProjectId(null);
                setProjectName("");
                setSavedKey(getContentKey(handleReset(), ""));
                setSaveError("");
                setFailedKey(null);
            }

            return undefined;
        }

        if (projectIdParam === loadedIdRef.current) {
            return undefined;
        }

        if (!userId) {
            goTo("/login", { replace: true, state: { from: currentLocation } });
            return undefined;
        }

        let isCancelled = false;

        const load = async () => {
            setIsLoadingProject(true);
            setLoadError("");

            const [projectResult, certificatesResult] = await Promise.all([
                supabase.from("projects").select("id, name").eq("id", projectIdParam).maybeSingle(),
                supabase
                    .from("certificates")
                    .select("id, template_id, verify_code, data")
                    .eq("project_id", projectIdParam)
                    .order("page_order")
            ]);

            if (isCancelled) {
                return;
            }

            if (projectResult.error || certificatesResult.error) {
                console.error(projectResult.error || certificatesResult.error);
                setLoadError("Couldn't open this project. Please try again.");
            } else if (!projectResult.data || certificatesResult.data.length === 0) {
                setLoadError("This project doesn't exist, or it belongs to another account.");
            } else {
                const loadedPages = certificatesResult.data.map(pageFromRow);

                loadedIdRef.current = projectIdParam;
                setProjectId(projectIdParam);
                setProjectName(projectResult.data.name);
                setPages(loadedPages);
                setSavedKey(getContentKey(loadedPages, projectResult.data.name));
                setSaveError("");
                setFailedKey(null);
                handleLoaded(loadedPages);
            }

            setIsLoadingProject(false);
        };

        load();

        return () => {
            isCancelled = true;
        };
    }, [projectIdParam, userId, isAuthLoading, setPages]);
    /* eslint-enable react-hooks/set-state-in-effect */

    const hasError = Boolean(saveError) && failedKey === contentKey && !isSaving;
    let status = "idle";
    let statusText = "";

    if (isSaving) {
        status = "saving";
        statusText = "Saving...";
    } else if (hasError) {
        status = "error";
        statusText = saveError;
    } else if (isDirty) {
        status = "unsaved";
        statusText = "Unsaved changes";
    } else if (projectId) {
        status = "saved";
        statusText = "All changes saved";
    }

    return { projectName, setProjectName, status, statusText, isDirty, isSaving, isLoadingProject, loadError, save };
}

export default useProjectSync;