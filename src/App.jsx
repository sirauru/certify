import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import TemplateList from "./components/TemplateList";
import CustomizationForm from "./components/CustomizationForm";
import CertificatePreview from "./components/CertificatePreview";
import CanvasEditor from "./components/CanvasEditor";
import PropertiesPanel from "./components/PropertiesPanel";
import ExportStage from "./components/ExportStage";
import templates from "./data/templates";
import { MAX_SIGNERS } from "./data/initialFormData";
import { MAX_PAGES, createPage, duplicatePage } from "./data/pages";
import { BORDER_ID } from "./data/defaultLayout";
import ASSETS from "./data/assets";
import getPageElements from "./utils/pageElements";
import "./App.css";

const MAX_CUSTOM_ELEMENTS = 20;
const MAX_HISTORY = 50;
const UPDATE_MERGE_MS = 700;
const NON_TEXT_INPUTS = ["range", "color", "checkbox", "radio", "button", "file", "submit"];
const EMPTY_HISTORY = { past: [], future: [] };

/*  
 * DOCU: Copies page layout data for undo and redo.  
 * @param {object} page - Page to take the snapshot from  
 * @returns {object} - Layout overrides, layer order, border state, and added elements  
 *  
 */
function getLayoutSnapshot(page) {
    return {
        layoutOverrides: page.layoutOverrides,
        layerOrder: page.layerOrder,
        isBorderVisible: page.isBorderVisible,
        customElements: page.customElements
    };
}

function App() {
    const [pages, setPages] = useState(() => [createPage(1, templates[0])]);
    const [activePageId, setActivePageId] = useState(1);
    const [histories, setHistories] = useState({});
    const [exportJob, setExportJob] = useState(null);
    const [exportError, setExportError] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [activeTool, setActiveTool] = useState("templates");
    const [selectedElementId, setSelectedElementId] = useState(null);
    const nextPageIdRef = useRef(2);
    const lastUpdateRef = useRef({ id: null, time: 0 });
    const shortcutsRef = useRef(null);

    const activePage = pages.find((page) => page.id === activePageId) || pages[0];
    const formData = activePage.formData;
    const selectedTemplate = templates.find((template) => template.id === activePage.templateId);
    const elements = getPageElements(activePage);
    const isCustomFull = activePage.customElements.length >= MAX_CUSTOM_ELEMENTS;
    const isExporting = exportJob !== null;
    const activeHistory = histories[activePage.id] || EMPTY_HISTORY;
    const activePageNumber = pages.findIndex((page) => page.id === activePage.id) + 1;

    /*  
     * DOCU: Merges changes into a page. Accepts an object or an updater function.  
     * @param {number} pageId - Id of the page to change  
     * @param {object|function(object): object} change - Values to merge into the page  
     *  
     */
    const updatePage = (pageId, change) => {
        setPages((previous) => previous.map((page) => {
            if (page.id !== pageId) {
                return page;
            }

            return { ...page, ...(typeof change === "function" ? change(page) : change) };
        }));
    };

    const updateActivePage = (change) => {
        updatePage(activePage.id, change);
    };

    /*  
     * DOCU: Updates active page form data with an updater function.  
     * @param {function(object): object} change - Function that returns the next form data  
     *  
     */
    const patchForm = (change) => {
        updateActivePage((page) => ({ formData: change(page.formData) }));
    };

    /*  
     * DOCU: Applies template defaults to the active page's type, heading, intro, and colors.  
     * @param {string} templateId - Id of the clicked template  
     *  
     */
    const handleSelectTemplate = (templateId) => {
        const template = templates.find((item) => item.id === templateId);

        if (!template) {
            return;
        }

        updateActivePage((page) => ({
            templateId,
            formData: {
                ...page.formData,
                certificateType: template.certificateType,
                heading: template.heading,
                introText: "",
                primaryColor: template.primary,
                secondaryColor: template.accent
            }
        }));
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        patchForm((previous) => ({ ...previous, [name]: value }));
    };

    /*  
     * DOCU: Stores a temporary preview URL for an uploaded image.  
     * The URL is never released because duplicated pages can share it.  
     * @param {Event} event - Change event from a file input whose name matches a formData key  
     *  
     */
    const handleFileChange = (event) => {
        const { name, files } = event.target;
        const file = files[0];

        if (!file) {
            return;
        }

        const imageUrl = URL.createObjectURL(file);

        event.target.value = "";
        patchForm((previous) => ({ ...previous, [name]: imageUrl }));
    };

    /*  
     * DOCU: Updates one signer field on the active page.  
     * @param {number} signerId - Id of the signer to update  
     * @param {string} field - Signer key to change: "name", "role", or "signatureImage"  
     * @param {string} value - New value, or "" to clear the signature image  
     *  
     */
    const handleSignerChange = (signerId, field, value) => {
        patchForm((previous) => ({
            ...previous,
            signers: previous.signers.map((signer) => (
                signer.id === signerId ? { ...signer, [field]: value } : signer
            ))
        }));
    };

    const handleAddSigner = () => {
        patchForm((previous) => {
            if (previous.signers.length >= MAX_SIGNERS) {
                return previous;
            }

            const nextId = Math.max(...previous.signers.map((signer) => signer.id)) + 1;
            const newSigner = { id: nextId, name: "", role: "", signatureImage: "" };

            return { ...previous, signers: [...previous.signers, newSigner] };
        });
    };

    const handleRemoveSigner = (signerId) => {
        patchForm((previous) => ({
            ...previous,
            signers: previous.signers.filter((signer) => signer.id !== signerId)
        }));
    };

    const startExport = (exportPages, fileName) => {
        if (isExporting) {
            return;
        }

        setExportError("");
        setExportJob({ pages: exportPages, fileName });
    };

    const handleExportDone = useCallback((message) => {
        setExportError(message);
        setExportJob(null);
    }, []);

    const handleDownloadPdf = () => {
        const recipientSlug = (formData.recipientName || "certificate")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        startExport([activePage], `${recipientSlug || "certificate"}.pdf`);
    };

    const handleDownloadAll = () => {
        startExport(pages, "certificates.pdf");
    };

    const takePageId = () => {
        const id = nextPageIdRef.current;

        nextPageIdRef.current += 1;

        return id;
    };

    /*  
     * DOCU: Inserts a page after the target, activates it, and clears element selection.  
     * @param {object} newPage - Page to insert  
     * @param {number} afterPageId - Id of the page it goes after  
     *  
     */
    const insertPage = (newPage, afterPageId) => {
        setPages((previous) => {
            const index = previous.findIndex((page) => page.id === afterPageId);
            const next = [...previous];

            next.splice(index + 1, 0, newPage);

            return next;
        });
        lastUpdateRef.current = { id: null, time: 0 };
        setSelectedElementId(null);
        setActivePageId(newPage.id);
    };

    const handleSelectPage = (pageId) => {
        if (pageId === activePage.id) {
            return;
        }

        lastUpdateRef.current = { id: null, time: 0 };
        setSelectedElementId(null);
        setActivePageId(pageId);
    };

    /*  
     * DOCU: Appends a page using the specified template or the active page's template.  
     * @param {string} [templateId] - Template for the new page  
     *  
     */
    const handleAddPage = (templateId) => {
        if (pages.length >= MAX_PAGES) {
            return;
        }

        const template = templates.find((item) => item.id === templateId) || selectedTemplate;

        insertPage(createPage(takePageId(), template), pages[pages.length - 1].id);
    };

    const handleDuplicatePage = (pageId) => {
        const source = pages.find((page) => page.id === pageId);

        if (!source || pages.length >= MAX_PAGES) {
            return;
        }

        insertPage(duplicatePage(source, takePageId()), pageId);
    };

    const handleDeletePage = (pageId) => {
        if (pages.length <= 1 || !window.confirm("Delete this page? This can't be undone.")) {
            return;
        }

        const index = pages.findIndex((page) => page.id === pageId);
        const remaining = pages.filter((page) => page.id !== pageId);

        if (pageId === activePage.id) {
            lastUpdateRef.current = { id: null, time: 0 };
            setSelectedElementId(null);
            setActivePageId(remaining[Math.min(index, remaining.length - 1)].id);
        }

        setPages(remaining);
        setHistories((previous) => {
            const next = { ...previous };

            delete next[pageId];

            return next;
        });
    };

    /*  
     * DOCU: Moves a page up or down, changing its PDF order.  
     * @param {number} pageId - Id of the page to move  
     * @param {number} direction - -1 to move up, 1 to move down  
     *  
     */
    const handleMovePage = (pageId, direction) => {
        setPages((previous) => {
            const index = previous.findIndex((page) => page.id === pageId);
            const target = index + direction;

            if (index === -1 || target < 0 || target >= previous.length) {
                return previous;
            }

            const next = [...previous];

            [next[index], next[target]] = [next[target], next[index]];

            return next;
        });
    };

    /*  
     * DOCU: Adds the active page layout to undo history and clears redo history.  
     * Call it right before a change so Ctrl+Z can bring the layout back to how it is now.  
     *  
     */
    const recordHistory = () => {
        const snapshot = getLayoutSnapshot(activePage);
        const pageId = activePage.id;

        lastUpdateRef.current = { id: null, time: 0 };
        setHistories((previous) => {
            const current = previous[pageId] || EMPTY_HISTORY;

            return {
                ...previous,
                [pageId]: { past: [...current.past, snapshot].slice(-MAX_HISTORY), future: [] }
            };
        });
    };

    const handleUndo = () => {
        if (activeHistory.past.length === 0) {
            return;
        }

        const pageId = activePage.id;
        const previousSnapshot = activeHistory.past[activeHistory.past.length - 1];
        const currentSnapshot = getLayoutSnapshot(activePage);

        lastUpdateRef.current = { id: null, time: 0 };
        setHistories((previous) => ({
            ...previous,
            [pageId]: {
                past: activeHistory.past.slice(0, -1),
                future: [...activeHistory.future, currentSnapshot]
            }
        }));
        updatePage(pageId, previousSnapshot);
    };

    const handleRedo = () => {
        if (activeHistory.future.length === 0) {
            return;
        }

        const pageId = activePage.id;
        const nextSnapshot = activeHistory.future[activeHistory.future.length - 1];
        const currentSnapshot = getLayoutSnapshot(activePage);

        lastUpdateRef.current = { id: null, time: 0 };
        setHistories((previous) => ({
            ...previous,
            [pageId]: {
                past: [...activeHistory.past, currentSnapshot],
                future: activeHistory.future.slice(0, -1)
            }
        }));
        updatePage(pageId, nextSnapshot);
    };

    const applyElementChanges = (elementId, changes) => {
        updateActivePage((page) => {
            if (page.customElements.some((element) => element.id === elementId)) {
                return {
                    customElements: page.customElements.map((element) => (
                        element.id === elementId ? { ...element, ...changes } : element
                    ))
                };
            }

            return {
                layoutOverrides: {
                    ...page.layoutOverrides,
                    [elementId]: { ...page.layoutOverrides[elementId], ...changes }
                }
            };
        });
    };

    /*  
     * DOCU: Updates element values and records an undo step.  
     * Updates to the same element within a short time share one undo step, so a whole drag is undone at once.  
     * @param {string} elementId - Id of the element that changed  
     * @param {object} changes - Values to merge: x, y, w, h, scale, text formatting, hidden, fill, or text  
     *  
     */
    const handleUpdateElement = (elementId, changes) => {
        const now = Date.now();
        const last = lastUpdateRef.current;

        if (last.id !== elementId || now - last.time > UPDATE_MERGE_MS) {
            recordHistory();
        }

        lastUpdateRef.current = { id: elementId, time: now };
        applyElementChanges(elementId, changes);
    };

    const handleResetLayout = () => {
        recordHistory();
        updateActivePage({ layoutOverrides: {}, layerOrder: [], isBorderVisible: true });
    };

    const handleToggleBorder = () => {
        recordHistory();
        updateActivePage((page) => ({ isBorderVisible: !page.isBorderVisible }));
    };

    /*  
     * DOCU: Moves an element one layer forward or backward.  
     * @param {string} elementId - Id of the element to move  
     * @param {number} direction - 1 to bring forward, -1 to send backward  
     *  
     */
    const handleMoveLayer = (elementId, direction) => {
        const ids = elements.map((element) => element.id);
        const index = ids.indexOf(elementId);
        const target = index + direction;

        if (index === -1 || target < 0 || target >= ids.length) {
            return;
        }

        recordHistory();
        [ids[index], ids[target]] = [ids[target], ids[index]];
        updateActivePage({ layerOrder: ids });
    };

    /*  
     * DOCU: Saves canvas text to its form field, signer field, or added text box.  
     * @param {string} field - formData key of the edited text, "intro" for the sentence above the recipient, "signerName", "signerRole", or "custom"  
     * @param {string} value - New text, or "" to bring back the sample text  
     * @param {string} elementId - Id of the edited element, used for signer text and added text boxes  
     *  
     */
    const handleEditText = (field, value, elementId) => {
        if (field === "custom") {
            handleUpdateElement(elementId, { text: value });
            return;
        }

        if (field === "signerName" || field === "signerRole") {
            const target = elements.find((element) => element.id === elementId);

            if (target) {
                handleSignerChange(target.signerId, field === "signerName" ? "name" : "role", value);
            }

            return;
        }

        const key = field === "intro" ? "introText" : field;

        patchForm((previous) => ({ ...previous, [key]: value }));
    };

    /*  
     * DOCU: Adds and selects an element on the active page.  
     * @param {string} kind - Counter key used for the id and the label number, such as "text" or "line"  
     * @param {string} label - Name shown in the layer stack, followed by the counter  
     * @param {object} details - Values for this kind of element: type plus text, src, or shape settings  
     *  
     */
    const addCustomElement = (kind, label, details) => {
        if (isCustomFull) {
            return;
        }

        const count = (activePage.customCounts[kind] || 0) + 1;
        const element = {
            id: `custom-${kind}-${count}`,
            custom: true,
            label: `${label} ${count}`,
            x: 35,
            y: 42,
            w: 30,
            ...details
        };

        recordHistory();
        updateActivePage((page) => ({
            customElements: [...page.customElements, element],
            customCounts: { ...page.customCounts, [kind]: count }
        }));
        setSelectedElementId(element.id);
    };

    const handleAddText = () => {
        addCustomElement("text", "Text", {
            type: "text",
            variant: "custom",
            field: "custom",
            text: "New text",
            x: 30,
            w: 40
        });
    };

    const handleAddImage = (file) => {
        if (isCustomFull) {
            return;
        }

        addCustomElement("image", "Image", { type: "image", src: URL.createObjectURL(file), x: 40, y: 35, w: 20 });
    };

    const handleAddShape = (shape) => {
        const presets = {
            rectangle: { label: "Rectangle", w: 25, h: 15 },
            ellipse: { label: "Circle", w: 12, h: 17 },
            line: { label: "Line", w: 30, h: 0.6 }
        };
        const preset = presets[shape];

        addCustomElement(shape, preset.label, {
            type: "shape",
            shape,
            fill: formData.secondaryColor,
            w: preset.w,
            h: preset.h,
            x: 35,
            y: 40
        });
    };

    /*  
     * DOCU: Adds a decorative asset and opens the canvas editor for placement.  
     * @param {string} assetId - Id of the clicked asset in the assets list  
     *  
     */
    const handleAddAsset = (assetId) => {
        const asset = ASSETS.find((item) => item.id === assetId);

        if (!asset || isCustomFull) {
            return;
        }

        addCustomElement(asset.id, asset.label, {
            type: "asset",
            assetId: asset.id,
            ...asset.place
        });
        setIsEditing(true);
    };

    /*  
     * DOCU: Removes added elements; hides built-in elements and the border.  
     * Every removal is recorded so Ctrl+Z restores it.  
     * @param {string} elementId - Id of the element to delete or hide, or the border id  
     *  
     */
    const handleDeleteElement = (elementId) => {
        if (elementId === BORDER_ID) {
            if (activePage.isBorderVisible) {
                recordHistory();
                updateActivePage({ isBorderVisible: false });
            }

            return;
        }

        const target = elements.find((element) => element.id === elementId);

        if (!target) {
            return;
        }

        if (!target.custom) {
            if (!target.hidden) {
                recordHistory();
                applyElementChanges(elementId, { hidden: true });
            }

            return;
        }

        recordHistory();
        updateActivePage((page) => ({
            customElements: page.customElements.filter((element) => element.id !== elementId),
            layerOrder: page.layerOrder.filter((id) => id !== elementId)
        }));
        setSelectedElementId((previous) => (previous === elementId ? null : previous));
    };

    const handleOpenEditor = () => {
        setIsEditing(true);
    };

    /*  
     * DOCU: Activates a page and opens its canvas editor.  
     * @param {number} pageId - Id of the page whose edit icon was clicked  
     *  
     */
    const handleEditPage = (pageId) => {
        handleSelectPage(pageId);
        setIsEditing(true);
    };

    const handleCloseEditor = () => {
        setIsEditing(false);
        setSelectedElementId(null);
    };

    useEffect(() => {
        shortcutsRef.current = {
            undo: handleUndo,
            redo: handleRedo,
            remove: () => {
                if (selectedElementId) {
                    handleDeleteElement(selectedElementId);
                }
            }
        };
    });

    useEffect(() => {
        if (!isEditing) {
            return undefined;
        }

        /*  
         * DOCU: Handles undo, redo, and delete shortcuts in the canvas editor.  
         * Keys pressed inside text fields are left alone so typing can be undone normally.  
         * @param {KeyboardEvent} event - Keydown event on the page  
         *  
         */
        const handleKeyDown = (event) => {
            const target = event.target;
            const isTextField = target.isContentEditable
                || target.tagName === "TEXTAREA"
                || (target.tagName === "INPUT" && !NON_TEXT_INPUTS.includes(target.type));

            if (event.defaultPrevented || isTextField) {
                return;
            }

            const hasModifier = event.ctrlKey || event.metaKey;
            const key = event.key.toLowerCase();

            if (hasModifier && key === "z" && !event.shiftKey) {
                event.preventDefault();
                shortcutsRef.current.undo();
            } else if (hasModifier && (key === "y" || (key === "z" && event.shiftKey))) {
                event.preventDefault();
                shortcutsRef.current.redo();
            } else if (event.key === "Delete" && target.tagName !== "SELECT") {
                event.preventDefault();
                shortcutsRef.current.remove();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isEditing]);

    const workspaceClass = isEditing ? "workspace workspace--editor" : "workspace";

    return (
        <div className="app">
            <Header />
            <main>
                <h1 className="visually-hidden">Generate Professional Certificates in Seconds</h1>
                <div className={workspaceClass}>
                    <TemplateList
                        templates={templates}
                        selectedId={activePage.templateId}
                        onSelect={handleSelectTemplate}
                        activeTool={activeTool}
                        onToolChange={setActiveTool}
                        onAddTemplatePage={handleAddPage}
                        canAddPage={pages.length < MAX_PAGES}
                        onAddAsset={handleAddAsset}
                        isAssetsFull={isCustomFull}
                        assetColors={{ primary: formData.primaryColor, secondary: formData.secondaryColor }}
                    />
                    {isEditing ? (
                        <>
                            <CanvasEditor
                                formData={formData}
                                template={selectedTemplate}
                                elements={elements}
                                selectedId={selectedElementId}
                                onSelect={setSelectedElementId}
                                onUpdateElement={handleUpdateElement}
                                onEditText={handleEditText}
                                onDeleteElement={handleDeleteElement}
                                onAddText={handleAddText}
                                onAddImage={handleAddImage}
                                onAddShape={handleAddShape}
                                isCustomFull={isCustomFull}
                                isBorderVisible={activePage.isBorderVisible}
                                onClose={handleCloseEditor}
                                onUndo={handleUndo}
                                onRedo={handleRedo}
                                canUndo={activeHistory.past.length > 0}
                                canRedo={activeHistory.future.length > 0}
                                onDownloadPdf={handleDownloadPdf}
                                isExporting={isExporting}
                                exportError={exportError}
                                pages={pages}
                                activePageId={activePage.id}
                                maxPages={MAX_PAGES}
                                onSelectPage={handleSelectPage}
                                onAddPage={handleAddPage}
                                onDuplicatePage={handleDuplicatePage}
                                onDeletePage={handleDeletePage}
                                onDownloadAll={handleDownloadAll}
                            />
                            <PropertiesPanel
                                elements={elements}
                                selectedId={selectedElementId}
                                onSelect={setSelectedElementId}
                                onUpdateElement={handleUpdateElement}
                                onMoveLayer={handleMoveLayer}
                                onDeleteElement={handleDeleteElement}
                                isBorderVisible={activePage.isBorderVisible}
                                onToggleBorder={handleToggleBorder}
                                onResetLayout={handleResetLayout}
                            />
                        </>
                    ) : (
                        <>
                            <CustomizationForm
                                formData={formData}
                                template={selectedTemplate}
                                onChange={handleChange}
                                onFileChange={handleFileChange}
                                onSignerChange={handleSignerChange}
                                onAddSigner={handleAddSigner}
                                onRemoveSigner={handleRemoveSigner}
                                onDownloadPdf={handleDownloadPdf}
                                isExporting={isExporting}
                                exportError={exportError}
                                onEditLayout={handleOpenEditor}
                                pageNumber={activePageNumber}
                                pageCount={pages.length}
                                onDownloadAll={handleDownloadAll}
                            />
                            <CertificatePreview
                                pages={pages}
                                activePageId={activePage.id}
                                maxPages={MAX_PAGES}
                                onSelectPage={handleSelectPage}
                                onDuplicatePage={handleDuplicatePage}
                                onDeletePage={handleDeletePage}
                                onMovePage={handleMovePage}
                                onEditPage={handleEditPage}
                                onAddPage={handleAddPage}
                            />
                        </>
                    )}
                </div>
            </main>
            {exportJob && <ExportStage job={exportJob} onDone={handleExportDone} />}
        </div>
    );
}

export default App;