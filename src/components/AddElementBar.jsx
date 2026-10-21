import { Circle, Image as ImageIcon, Minus, QrCode as QrCodeIcon, Square, Type } from "lucide-react";
import "./AddElementBar.css";

function AddElementBar({ onAddText, onAddImage, onAddShape, onAddQr, hasQr, isFull }) {
    const handleFileChange = (event) => {
        const file = event.target.files[0];

        if (file) {
            onAddImage(file);
        }

        event.target.value = "";
    };

    return (
        <div className="add-bar" role="group" aria-label="Add new element">
            <span className="add-bar-label">Add</span>
            <button type="button" className="add-button" onClick={onAddText} disabled={isFull}>
                <Type size={14} aria-hidden="true" />
                <span>Text</span>
            </button>
            <input
                id="add-image-file"
                className="visually-hidden"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isFull}
            />
            <label
                className={isFull ? "add-button add-button--disabled" : "add-button"}
                htmlFor="add-image-file"
            >
                <ImageIcon size={14} aria-hidden="true" />
                <span>Image</span>
            </label>
            <button type="button" className="add-button" onClick={() => onAddShape("rectangle")} disabled={isFull}>
                <Square size={14} aria-hidden="true" />
                <span>Rectangle</span>
            </button>
            <button type="button" className="add-button" onClick={() => onAddShape("ellipse")} disabled={isFull}>
                <Circle size={14} aria-hidden="true" />
                <span>Circle</span>
            </button>
            <button type="button" className="add-button" onClick={() => onAddShape("line")} disabled={isFull}>
                <Minus size={14} aria-hidden="true" />
                <span>Line</span>
            </button>
            <button
                type="button"
                className="add-button"
                onClick={onAddQr}
                disabled={isFull || hasQr}
                title={hasQr ? "This page already has a QR code" : undefined}
            >
                <QrCodeIcon size={14} aria-hidden="true" />
                <span>QR Code</span>
            </button>
            {isFull && <span className="add-bar-hint">Element limit reached.</span>}
        </div>
    );
}

export default AddElementBar;