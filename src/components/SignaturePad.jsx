import { useEffect, useRef, useState } from "react";
import { lockScroll, unlockScroll } from "../utils/scrollLock";
import "./SignaturePad.css";

const CROP_PADDING_PX = 10;

/*  
 * DOCU: Exports the drawing as a cropped PNG with margin around the ink.  
 * @param {HTMLCanvasElement} canvas - Signature canvas with a transparent background  
 * @returns {string} - PNG data URL of the cropped drawing, or of the whole canvas when nothing is drawn  
 *  
 */
function getCroppedDataUrl(canvas) {
    const { width, height } = canvas;
    const { data } = canvas.getContext("2d").getImageData(0, 0, width, height);
    let minX = width;
    let minY = height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            if (data[(y * width + x) * 4 + 3] > 0) {
                minX = Math.min(minX, x);
                minY = Math.min(minY, y);
                maxX = Math.max(maxX, x);
                maxY = Math.max(maxY, y);
            }
        }
    }

    if (maxX === -1) {
        return canvas.toDataURL("image/png");
    }

    const left = Math.max(0, minX - CROP_PADDING_PX);
    const top = Math.max(0, minY - CROP_PADDING_PX);
    const right = Math.min(width, maxX + CROP_PADDING_PX);
    const bottom = Math.min(height, maxY + CROP_PADDING_PX);
    const cropped = document.createElement("canvas");

    cropped.width = right - left;
    cropped.height = bottom - top;
    cropped.getContext("2d").drawImage(canvas, left, top, cropped.width, cropped.height, 0, 0, cropped.width, cropped.height);

    return cropped.toDataURL("image/png");
}

function SignaturePad({ onSave, onClose }) {
    const dialogRef = useRef(null);
    const canvasRef = useRef(null);
    const isDrawingRef = useRef(false);
    const [hasStrokes, setHasStrokes] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        const context = canvasRef.current.getContext("2d");

        if (!dialog.open) {
            dialog.showModal();
        }

        context.lineWidth = 3;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.strokeStyle = "#111827";
        lockScroll();

        return unlockScroll;
    }, []);

    /*  
     * DOCU: Converts pointer coordinates to pixels for the CSS-scaled canvas.  
     * @param {PointerEvent} event - Pointer event fired on the canvas  
     * @returns {{x: number, y: number}} - Position in canvas pixels  
     *  
     */
    const getPoint = (event) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) * (canvas.width / rect.width),
            y: (event.clientY - rect.top) * (canvas.height / rect.height)
        };
    };

    const handlePointerDown = (event) => {
        const context = canvasRef.current.getContext("2d");
        const { x, y } = getPoint(event);

        event.currentTarget.setPointerCapture(event.pointerId);
        isDrawingRef.current = true;
        context.beginPath();
        context.moveTo(x, y);
    };

    const handlePointerMove = (event) => {
        if (!isDrawingRef.current) {
            return;
        }

        const context = canvasRef.current.getContext("2d");
        const { x, y } = getPoint(event);

        context.lineTo(x, y);
        context.stroke();
        setHasStrokes(true);
    };

    const handlePointerUp = () => {
        isDrawingRef.current = false;
    };

    const handleClear = () => {
        const canvas = canvasRef.current;
        canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
        setHasStrokes(false);
    };

    const handleSave = () => {
        onSave(getCroppedDataUrl(canvasRef.current));
    };

    return (
        <dialog
            ref={dialogRef}
            className="signature-dialog"
            onClose={onClose}
            aria-labelledby="signature-pad-title"
        >
            <h2 id="signature-pad-title" className="signature-title">Draw Signature</h2>
            <p className="signature-hint">Use your mouse, finger, or stylus.</p>
            <canvas
                ref={canvasRef}
                className="signature-canvas"
                width={600}
                height={240}
                aria-label="Signature drawing area"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
            ></canvas>
            <div className="signature-pad-actions">
                <button type="button" className="pad-button" onClick={handleClear}>Clear</button>
                <button type="button" className="pad-button" onClick={onClose}>Cancel</button>
                <button
                    type="button"
                    className="pad-button pad-button--primary"
                    onClick={handleSave}
                    disabled={!hasStrokes}
                >
                    Save
                </button>
            </div>
        </dialog>
    );
}

export default SignaturePad;