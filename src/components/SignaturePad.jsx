import { useEffect, useRef, useState } from "react";
import "./SignaturePad.css";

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
    }, []);

    /*  
     * DOCU: Converts a pointer position to canvas pixels, since the canvas is scaled by CSS.  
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
        onSave(canvasRef.current.toDataURL("image/png"));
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