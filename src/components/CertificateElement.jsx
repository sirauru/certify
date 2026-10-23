import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import AssetGraphic from "./AssetGraphic";
import DecorGraphic from "./DecorGraphic";
import QrCode from "./QrCode";
import getVerifyUrl from "../lib/verifyUrl";
import useSettings from "../hooks/useSettings";
import formatDate from "../utils/formatDate";
import placeholders from "../data/placeholders";
import { PT_PER_CQW } from "../data/textDefaults";
import { INTRO_BY_TYPE } from "../data/certificateTypes";

const KEY_STEP = 1;
const KEY_STEP_LARGE = 5;
const MIN_WIDTH = 5;
const TAP_SLOP_PX = 6;
const DOUBLE_TAP_MS = 350;

const ARROW_DIRECTIONS = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1]
};

/*  
 * DOCU: Returns element text or sample text when the field is empty.  
 * @param {string} field - formData key the element is bound to, or "intro" for the sentence picked by certificate type  
 * @param {object} formData - Current form values  
 * @param {object} template - Selected template, used for the heading when the heading field is empty  
 * @param {object} element - Element being drawn, used to find its signer for signer name and role text  
 * @returns {string} - Text to display
 *  
 */
function getText(field, formData, template, element) {
    const signer = formData.signers.find((item) => item.id === element.signerId);
    const textByField = {
        heading: formData.heading || template.heading,
        intro: formData.introText || INTRO_BY_TYPE[formData.certificateType],
        recipientName: formData.recipientName || placeholders.recipientName,
        description: formData.description || template.description || placeholders.description,
        date: formatDate(formData.date),
        signerName: (signer && signer.name) || placeholders.signerName,
        signerRole: (signer && signer.role) || placeholders.signerRole
    };

    return textByField[field];
}

/*  
 * DOCU: Clamps a value to a range; the minimum wins when the range is inverted.  
 * @param {number} value - Value to limit  
 * @param {number} min - Lowest allowed value  
 * @param {number} max - Highest allowed value  
 * @returns {number} - Value inside the range  
 *  
 */
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), Math.max(min, max));
}

/*  
 * DOCU: Rounds a value to the nearest grid step.  
 * @param {number} value - Position or edge in percent  
 * @param {number} step - Grid step in percent; 0 turns snapping off  
 * @returns {number} - Snapped value, or the value unchanged when step is 0  
 *  
 */
function snapTo(value, step) {
    return step ? Math.round(value / step) * step : value;
}

/*  
 * DOCU: Converts saved text formatting to inline style; unset values retain template styling.  
 * @param {object} element - Layout element that may hold fontFamily, fontSize (pt), bold, color, and align  
 * @returns {object} - Inline style object for the text  
 *  
 */
function buildTextStyle(element) {
    const style = {};

    if (element.fontFamily) {
        style.fontFamily = element.fontFamily;
    }

    if (element.fontSize) {
        style.fontSize = `calc(${element.fontSize / PT_PER_CQW} * var(--u))`;
    }

    if (typeof element.bold === "boolean") {
        style.fontWeight = element.bold ? 700 : 400;
    }

    if (element.color) {
        style.color = element.color;
    }

    if (element.align) {
        style.textAlign = element.align;
    }

    return style;
}

function CertificateElement({ element, formData, template, verifyCode, isEditing, isSelected, onSelect, onUpdate, onEditText, onDelete }) {
    const elementRef = useRef(null);
    const dragRef = useRef(null);
    const resizeRef = useRef(null);
    const textRef = useRef(null);
    const ignoreBlurRef = useRef(false);
    const lastTapRef = useRef(0);
    const { settings } = useSettings();
    const paintColors = { primary: formData.primaryColor, secondary: formData.secondaryColor };
    const snap = settings.snap;
    const [isTextEditing, setIsTextEditing] = useState(false);

    const canEditText = element.type === "text" && element.field !== "date";
    let shownText = "";

    if (element.field === "custom") {
        shownText = element.text || "New text";
    } else if (element.type === "text") {
        shownText = getText(element.field, formData, template, element);
    }

    useEffect(() => {
        if (!isTextEditing || !textRef.current) {
            return;
        }

        const node = textRef.current;
        const range = document.createRange();
        const selection = window.getSelection();

        node.focus();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
    }, [isTextEditing]);

    const style = {
        left: `${element.x}%`,
        top: `${element.y}%`,
        width: `${element.w}%`,
        height: element.h === undefined ? undefined : `${element.h}%`,
        "--el-scale": element.scale ?? 1,
            "--el-opacity": element.opacity ?? 1
    };

    const startTextEditing = () => {
        ignoreBlurRef.current = false;
        onSelect(element.id);
        setIsTextEditing(true);
    };

    /*  
     * DOCU: Ends inline editing and saves text when it differs from the displayed value.  
     * @param {boolean} shouldSave - false to discard what was typed  
     * @param {boolean} returnFocus - true to move keyboard focus back to the element after a keyboard save or cancel  
     *  
     */
    const finishTextEditing = (shouldSave, returnFocus) => {
        const node = textRef.current;

        ignoreBlurRef.current = true;

        if (shouldSave && node) {
            const value = node.innerText.replace(/\r/g, "").replace(/\n+$/, "");

            if (value !== shownText) {
                onEditText(element.field, value, element.id);
            }
        }

        setIsTextEditing(false);

        if (returnFocus && elementRef.current) {
            elementRef.current.focus();
        }
    };

    const handleTextKeyDown = (event) => {
        event.stopPropagation();

        if (event.key === "Escape") {
            event.preventDefault();
            finishTextEditing(false, true);
            return;
        }

        const savesOnEnter = element.field !== "description" || event.ctrlKey || event.metaKey;

        if (event.key === "Enter" && savesOnEnter) {
            event.preventDefault();
            finishTextEditing(true, true);
        }
    };

    const handleTextPaste = (event) => {
        event.preventDefault();
        document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
    };

    const handleTextBlur = () => {
        if (!ignoreBlurRef.current) {
            finishTextEditing(true, false);
        }
    };

    let content;

    if (element.type === "logo") {
        content = (
            <div className="cert-logo">
                {formData.logo
                    ? <img className="certificate-logo" src={formData.logo} alt="Company logo" draggable={false} />
                    : <Logo variant="dark" accent={formData.secondaryColor} />}
            </div>
        );
    } else if (element.type === "signature") {
        const signer = formData.signers.find((item) => item.id === element.signerId);

        if (!signer) {
            return null;
        }

        content = (
            <div className="signature-slot">
                {signer.signatureImage ? (
                    <img
                        className="signature-image"
                        draggable={false}
                        src={signer.signatureImage}
                        alt={`Signature of ${signer.name || "signer"}`}
                    />
                ) : (
                    isEditing && <span className="signature-placeholder editor-only">Signature</span>
                )}
            </div>
        );
    } else if (element.type === "image") {
        content = element.src ? <img className="custom-image" src={element.src} alt={element.label} /> : null;
    } else if (element.type === "qr") {
        content = <QrCode text={verifyCode ? getVerifyUrl(verifyCode) : ""} />;
    } else if (element.type === "decor") {
        content = (
            <DecorGraphic
                kind={element.kind}
                tone={element.tone}
                flipX={element.flipX}
                flipY={element.flipY}
                colors={paintColors}
            />
        );
    } else if (element.type === "asset") {
        content = <AssetGraphic assetId={element.assetId} className="asset-graphic" colors={paintColors} />;
    } else if (element.type === "shape") {
        content = (
            <div
                className={`custom-shape custom-shape--${element.shape}`}
                style={{ backgroundColor: element.fill }}
            ></div>
        );
    } else {
        content = (
            <p
                key={isTextEditing ? "editing" : "viewing"}
                ref={textRef}
                className={`cert-text cert-text--${element.variant}`}
                style={buildTextStyle(element)}
                contentEditable={isTextEditing}
                suppressContentEditableWarning
                aria-label={isTextEditing ? `Editing ${element.label}` : undefined}
                onKeyDown={isTextEditing ? handleTextKeyDown : undefined}
                onPaste={isTextEditing ? handleTextPaste : undefined}
                onBlur={isTextEditing ? handleTextBlur : undefined}
            >
                {shownText}
            </p>
        );
    }

    if (!isEditing) {
        return <div className="cert-element" style={style}>{content}</div>;
    }

    const handlePointerDown = (event) => {
        if (isTextEditing) {
            return;
        }

        const node = elementRef.current;
        const canvasRect = node.offsetParent.getBoundingClientRect();

        dragRef.current = {
            startX: event.clientX,
            startY: event.clientY,
            originX: element.x,
            originY: element.y,
            canvasWidth: canvasRect.width,
            canvasHeight: canvasRect.height,
            heightPercent: (node.offsetHeight / canvasRect.height) * 100,
            moved: false
        };

        node.setPointerCapture(event.pointerId);
        onSelect(element.id);
    };

    const handlePointerMove = (event) => {
        const drag = dragRef.current;

        if (!drag) {
            return;
        }

        if (Math.abs(event.clientX - drag.startX) > TAP_SLOP_PX || Math.abs(event.clientY - drag.startY) > TAP_SLOP_PX) {
            drag.moved = true;
        }

        const deltaX = ((event.clientX - drag.startX) / drag.canvasWidth) * 100;
        const deltaY = ((event.clientY - drag.startY) / drag.canvasHeight) * 100;

        onUpdate(element.id, {
            x: clamp(snapTo(drag.originX + deltaX, snap), 0, 100 - element.w),
            y: clamp(snapTo(drag.originY + deltaY, snap), 0, 100 - drag.heightPercent)
        });
    };

    /*  
     * DOCU: Ends a drag; two quick touch taps on editable text start editing.  
     * @param {PointerEvent} event - pointerup or pointercancel  
     *  
     */
    const handlePointerEnd = (event) => {
        const drag = dragRef.current;

        dragRef.current = null;

        if (event.type !== "pointerup" || event.pointerType !== "touch" || !canEditText || !drag || drag.moved) {
            return;
        }

        const now = Date.now();

        if (now - lastTapRef.current < DOUBLE_TAP_MS) {
            lastTapRef.current = 0;
            startTextEditing();
        } else {
            lastTapRef.current = now;
        }
    };

    const beginResize = (side, event) => {
        const canvasRect = elementRef.current.offsetParent.getBoundingClientRect();

        event.stopPropagation();
        resizeRef.current = {
            side,
            startX: event.clientX,
            originX: element.x,
            originW: element.w,
            canvasWidth: canvasRect.width
        };

        event.currentTarget.setPointerCapture(event.pointerId);
        onSelect(element.id);
    };

    const handleResizeLeftStart = (event) => beginResize("left", event);
    const handleResizeRightStart = (event) => beginResize("right", event);

    const handleResizeMove = (event) => {
        const resize = resizeRef.current;

        if (!resize) {
            return;
        }

        const delta = ((event.clientX - resize.startX) / resize.canvasWidth) * 100;

        if (resize.side === "right") {
            const edge = snapTo(resize.originX + resize.originW + delta, snap);

            onUpdate(element.id, {
                w: clamp(edge - resize.originX, MIN_WIDTH, 100 - resize.originX)
            });
            return;
        }

        const rightEdge = resize.originX + resize.originW;
        const newX = clamp(snapTo(resize.originX + delta, snap), 0, rightEdge - MIN_WIDTH);

        onUpdate(element.id, { x: newX, w: rightEdge - newX });
    };

    const handleResizeEnd = () => {
        resizeRef.current = null;
    };

    const handleClick = (event) => {
        event.stopPropagation();
        onSelect(element.id);
    };

    const handleKeyDown = (event) => {
        if (isTextEditing) {
            return;
        }

        if (event.key === "Enter") {
            event.preventDefault();

            if (isSelected && canEditText) {
                startTextEditing();
            } else {
                onSelect(element.id);
            }

            return;
        }

        if (event.key === " ") {
            event.preventDefault();
            onSelect(element.id);
            return;
        }

        if (event.key === "Delete") {
            event.preventDefault();
            onDelete(element.id);
            return;
        }

        const direction = ARROW_DIRECTIONS[event.key];

        if (!direction) {
            return;
        }

        event.preventDefault();

        const node = elementRef.current;
        const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
        const heightPercent = (node.offsetHeight / node.offsetParent.offsetHeight) * 100;

        onSelect(element.id);
        onUpdate(element.id, {
            x: clamp(element.x + direction[0] * step, 0, 100 - element.w),
            y: clamp(element.y + direction[1] * step, 0, 100 - heightPercent)
        });
    };

    const editableClass = [
        "cert-element",
        "cert-element--editable",
        element.shape === "line" ? "cert-element--line" : "",
        isSelected ? "cert-element--selected" : ""
    ].filter(Boolean).join(" ");

    const ariaLabel = canEditText
        ? `${element.label}. Drag or use arrow keys to move. Press Enter to edit the text. Press Delete to remove it.`
        : `${element.label}. Drag or use arrow keys to move. Press Delete to remove it.`;

    return (
        <div
            ref={elementRef}
            className={editableClass}
            style={style}
            role="button"
            tabIndex={0}
            aria-label={ariaLabel}
            aria-pressed={isSelected}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onClick={handleClick}
            onDoubleClick={canEditText ? startTextEditing : undefined}
            onKeyDown={handleKeyDown}
        >
            {content}
            {isSelected && !isTextEditing && (
                <>
                    <span className="selection-box editor-only" aria-hidden="true"></span>
                    <span
                        className="resize-handle resize-handle--left editor-only"
                        aria-hidden="true"
                        onPointerDown={handleResizeLeftStart}
                        onPointerMove={handleResizeMove}
                        onPointerUp={handleResizeEnd}
                        onPointerCancel={handleResizeEnd}
                    ></span>
                    <span
                        className="resize-handle resize-handle--right editor-only"
                        aria-hidden="true"
                        onPointerDown={handleResizeRightStart}
                        onPointerMove={handleResizeMove}
                        onPointerUp={handleResizeEnd}
                        onPointerCancel={handleResizeEnd}
                    ></span>
                </>
            )}
        </div>
    );
}

export default CertificateElement;