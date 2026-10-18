import { AlignCenter, AlignLeft, AlignRight, Bold } from "lucide-react";
import { FONT_OPTIONS, SIZE_OPTIONS, getTextDefaults } from "../data/textDefaults";
import "./TextToolbar.css";

const ALIGNMENTS = [
    { value: "left", label: "Align left", Icon: AlignLeft },
    { value: "center", label: "Align center", Icon: AlignCenter },
    { value: "right", label: "Align right", Icon: AlignRight }
];

function TextToolbar({ element, primaryColor, onUpdateElement }) {
    const isText = Boolean(element) && element.type === "text";
    const defaults = getTextDefaults(isText ? element.variant : "description", primaryColor);

    const fontFamily = (isText && element.fontFamily) || defaults.fontFamily;
    const fontSize = (isText && element.fontSize) || defaults.fontSize;
    const bold = isText && typeof element.bold === "boolean" ? element.bold : defaults.bold;
    const color = (isText && element.color) || defaults.color;
    const align = (isText && element.align) || defaults.align;

    const sizes = SIZE_OPTIONS.includes(fontSize)
        ? SIZE_OPTIONS
        : [...SIZE_OPTIONS, fontSize].sort((first, second) => first - second);

    const update = (changes) => {
        onUpdateElement(element.id, changes);
    };

    const fontOptions = FONT_OPTIONS.map((option) => (
        <option key={option.label} value={option.value}>{option.label}</option>
    ));

    const sizeOptions = sizes.map((size) => (
        <option key={size} value={size}>{size}</option>
    ));

    const alignButtons = ALIGNMENTS.map(({ value, label, Icon }) => (
        <button
            key={value}
            type="button"
            className={align === value ? "toolbar-button toolbar-button--active" : "toolbar-button"}
            aria-label={label}
            aria-pressed={align === value}
            disabled={!isText}
            onClick={() => update({ align: value })}
        >
            <Icon size={14} aria-hidden="true" />
        </button>
    ));

    return (
        <div className="text-toolbar" role="toolbar" aria-label="Text formatting">
            <select
                className="toolbar-select toolbar-select--font"
                aria-label="Font face"
                value={fontFamily}
                disabled={!isText}
                onChange={(event) => update({ fontFamily: event.target.value })}
            >
                {fontOptions}
            </select>
            <select
                className="toolbar-select"
                aria-label="Font size in points"
                value={fontSize}
                disabled={!isText}
                onChange={(event) => update({ fontSize: Number(event.target.value) })}
            >
                {sizeOptions}
            </select>
            <button
                type="button"
                className={bold ? "toolbar-button toolbar-button--active" : "toolbar-button"}
                aria-label="Bold"
                aria-pressed={bold}
                disabled={!isText}
                onClick={() => update({ bold: !bold })}
            >
                <Bold size={14} aria-hidden="true" />
            </button>
            <input
                type="color"
                className="toolbar-color"
                aria-label="Text color"
                value={color}
                disabled={!isText}
                onChange={(event) => update({ color: event.target.value })}
            />
            <div className="toolbar-group" role="group" aria-label="Text alignment">
                {alignButtons}
            </div>
            {!isText && <span className="toolbar-hint">Select a text element to format it.</span>}
        </div>
    );
}

export default TextToolbar;