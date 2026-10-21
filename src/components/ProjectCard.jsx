import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Copy, Pencil, Trash2 } from "lucide-react";
import CertificateView from "./CertificateView";
import templates from "../data/templates";
import { pageFromRow } from "../lib/projectData";
import getPageElements from "../utils/pageElements";

function ProjectCard({
    project,
    updatedLabel,
    isRenaming,
    isBusy,
    onStartRename,
    onRename,
    onCancelRename,
    onDuplicate,
    onDelete
}) {
    const [draft, setDraft] = useState(project.name);
    const pageLabel = `${project.pageCount} ${project.pageCount === 1 ? "page" : "pages"}`;

    const preview = useMemo(() => {
        if (!project.firstPage) {
            return null;
        }

        const page = pageFromRow(project.firstPage, 0);

        return {
            page,
            template: templates.find((item) => item.id === page.templateId),
            elements: getPageElements(page)
        };
    }, [project.firstPage]);

    const startRename = () => {
        setDraft(project.name);
        onStartRename(project.id);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onRename(project.id, draft);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            onCancelRename();
        }
    };

    const thumbnail = (
        <div className="project-thumb" aria-hidden="true">
            {preview ? (
                <CertificateView
                    formData={preview.page.formData}
                    template={preview.template}
                    elements={preview.elements}
                    isEditing={false}
                    showBorder={preview.page.isBorderVisible}
                    verifyCode={preview.page.verifyCode}
                    bare
                />
            ) : (
                <div className="project-thumb-empty">No preview</div>
            )}
        </div>
    );

    return (
        <li className="project-card">
            {isRenaming ? (
                <>
                    {thumbnail}
                    <form className="project-rename" onSubmit={handleSubmit}>
                        <label className="visually-hidden" htmlFor={`rename-${project.id}`}>Project name</label>
                        <input
                            id={`rename-${project.id}`}
                            className="form-control"
                            type="text"
                            maxLength={120}
                            autoFocus
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <button type="submit" className="project-save">Save</button>
                        <button type="button" className="project-cancel" onClick={onCancelRename}>Cancel</button>
                    </form>
                </>
            ) : (
                <Link className="project-card-link" to={`/project/${project.id}`}>
                    {thumbnail}
                    <h2 className="project-card-name">{project.name}</h2>
                    <p className="project-card-meta">{pageLabel} · {updatedLabel}</p>
                </Link>
            )}
            <div className="project-card-actions">
                <button
                    type="button"
                    className="page-icon"
                    onClick={startRename}
                    disabled={isBusy || isRenaming}
                    aria-label={`Rename ${project.name}`}
                    title="Rename"
                >
                    <Pencil size={14} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className="page-icon"
                    onClick={() => onDuplicate(project)}
                    disabled={isBusy}
                    aria-label={`Duplicate ${project.name}`}
                    title="Duplicate"
                >
                    <Copy size={14} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className="page-icon"
                    onClick={() => onDelete(project)}
                    disabled={isBusy}
                    aria-label={`Delete ${project.name}`}
                    title="Delete"
                >
                    <Trash2 size={14} aria-hidden="true" />
                </button>
                {isBusy && <span className="project-busy" role="status">Working...</span>}
            </div>
        </li>
    );
}

export default ProjectCard;