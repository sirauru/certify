import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import "./ProjectBar.css";

const SLOT_ID = "header-actions";

const subscribe = () => () => {};
const getSlot = () => document.getElementById(SLOT_ID);
const getServerSlot = () => null;

const STATUS_ICONS = {
    saving: <Loader2 className="status-icon status-icon--spin" size={14} aria-hidden="true" />,
    saved: <Check className="status-icon" size={14} aria-hidden="true" />,
    error: <AlertCircle className="status-icon" size={14} aria-hidden="true" />,
    unsaved: <span className="status-dot" aria-hidden="true"></span>
};

function ProjectBar({ user, projectName, onNameChange, status, statusText, isSaving, onSave }) {
    const slot = useSyncExternalStore(subscribe, getSlot, getServerSlot);

    if (!slot) {
        return null;
    }

    if (!user) {
        return createPortal(
            <p className="project-status project-status--guest">Log in to save your work</p>,
            slot
        );
    }

    return createPortal(
        <div className="project-controls">
            <label className="visually-hidden" htmlFor="project-name">Project name</label>
            <input
                id="project-name"
                className="form-control project-name-input"
                type="text"
                maxLength={120}
                placeholder="Untitled certificate"
                value={projectName}
                onChange={(event) => onNameChange(event.target.value)}
            />
            <p
                key={status}
                className={`project-status project-status--${status}`}
                role={status === "error" ? "alert" : "status"}
                title={statusText}
            >
                {STATUS_ICONS[status]}
                <span className="project-status-text">{statusText}</span>
            </p>
            <button type="button" className="project-save" onClick={onSave} disabled={isSaving}>
                {isSaving ? "Saving..." : "Save"}
            </button>
        </div>,
        slot
    );
}

export default ProjectBar;