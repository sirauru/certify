import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import ProjectCard from "../components/ProjectCard";
import { deleteProject, duplicateProject, listProjects, renameProject } from "../lib/projects";
import useConfirm from "../hooks/useConfirm";
import usePageMeta from "../hooks/usePageMeta";
import "./CertificatesPage.css";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

function CertificatesPage() {
    usePageMeta({
        title: "My certificates | Certify",
        description: "Your saved certificates.",
        noindex: true
    });
    const [projects, setProjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [renamingId, setRenamingId] = useState(null);
    const [busyId, setBusyId] = useState(null);
    const confirm = useConfirm();

    const refresh = useCallback(async () => {
        try {
            setProjects(await listProjects());
            setErrorMessage("");
        } catch (error) {
            console.error(error);
            setErrorMessage("Couldn't load your certificates. Please try again.");
        }
    }, []);

    useEffect(() => {
        let isCancelled = false;

        listProjects()
            .then((list) => {
                if (!isCancelled) {
                    setProjects(list);
                    setErrorMessage("");
                }
            })
            .catch((error) => {
                console.error(error);

                if (!isCancelled) {
                    setErrorMessage("Couldn't load your certificates. Please try again.");
                }
            })
            .finally(() => {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            });

        return () => {
            isCancelled = true;
        };
    }, []);

    /*  
     * DOCU: Runs a project action with a busy state, then reloads the list. Shows the message on failure.  
     * @param {string} id - Project id the action works on  
     * @param {function(): Promise<void>} action - Action to run  
     * @param {string} failMessage - Message shown when the action fails  
     *  
     */
    const runAction = async (id, action, failMessage) => {
        setBusyId(id);
        setErrorMessage("");

        try {
            await action();
            await refresh();
        } catch (error) {
            console.error(error);
            setErrorMessage(failMessage);
        } finally {
            setBusyId(null);
        }
    };

    const handleRename = (id, name) => {
        const trimmed = name.trim();

        setRenamingId(null);

        if (!trimmed) {
            return;
        }

        runAction(id, () => renameProject(id, trimmed), "Couldn't rename the project. Please try again.");
    };

    const handleDuplicate = (project) => {
        runAction(
            project.id,
            () => duplicateProject(project.id, project.name),
            "Couldn't duplicate the project. Please try again."
        );
    };

    const handleDelete = async (project) => {
        const pageWord = project.pageCount === 1 ? "page" : "pages";
        const confirmed = await confirm({
            title: `Delete "${project.name}"?`,
            message: `This removes the project and its ${project.pageCount} ${pageWord}. This can't be undone.`,
            confirmLabel: "Delete project",
            tone: "danger"
        });

        if (confirmed) {
            runAction(project.id, () => deleteProject(project.id), "Couldn't delete the project. Please try again.");
        }
    };

    if (isLoading) {
        return <p className="auth-status" role="status">Loading your certificates...</p>;
    }

    const cards = projects.map((project) => (
        <ProjectCard
            key={project.id}
            project={project}
            updatedLabel={dateFormat.format(new Date(project.updatedAt))}
            isRenaming={renamingId === project.id}
            isBusy={busyId === project.id}
            onStartRename={setRenamingId}
            onRename={handleRename}
            onCancelRename={() => setRenamingId(null)}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
        />
    ));

    return (
        <main className="certificates-page">
            <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "My certificates" }]} />
            <div className="certificates-header">
                <h1 className="certificates-title">My Certificates</h1>
                <Link className="new-project-link" to="/editor">
                    <Plus size={14} aria-hidden="true" />
                    <span>New certificate</span>
                </Link>
            </div>
            {errorMessage && <p className="certificates-error" role="alert">{errorMessage}</p>}
            {projects.length === 0 && !errorMessage ? (
                <section className="panel certificates-empty">
                    <p>No saved certificates yet.</p>
                    <Link className="placeholder-link" to="/editor">Create your first one</Link>
                </section>
            ) : (
                <ul className="project-grid">{cards}</ul>
            )}
        </main>
    );
}

export default CertificatesPage;