import { useEffect, useRef } from "react";
import { lockScroll, unlockScroll } from "../utils/scrollLock";
import "./ConfirmDialog.css";

function ConfirmDialog({
    title,
    message,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    tone = "default",
    onConfirm,
    onCancel
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!dialogRef.current.open) {
            dialogRef.current.showModal();
        }

        lockScroll();

        return unlockScroll;
    }, []);

    const handleNativeCancel = (event) => {
        event.preventDefault();
        onCancel();
    };

    const confirmClass = tone === "danger" ? "confirm-button confirm-button--danger" : "confirm-button";

    return (
        <dialog
            ref={dialogRef}
            className="confirm-dialog"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            onCancel={handleNativeCancel}
            onClose={onCancel}
        >
            <div className="confirm-body">
                <h2 id="confirm-title" className="confirm-title">{title}</h2>
                <p id="confirm-message" className="confirm-message">{message}</p>
                <div className="confirm-actions">
                    <button type="button" className="confirm-cancel" onClick={onCancel}>{cancelLabel}</button>
                    <button type="button" className={confirmClass} onClick={onConfirm}>{confirmLabel}</button>
                </div>
            </div>
        </dialog>
    );
}

export default ConfirmDialog;