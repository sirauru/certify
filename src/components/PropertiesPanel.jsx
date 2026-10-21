import { ChevronDown, ChevronUp, Eye, EyeOff, RotateCcw, Trash2 } from "lucide-react";
import { BORDER_ID } from "../data/defaultLayout";
import "./PropertiesPanel.css";

const MIN_WIDTH = 5;
const MIN_HEIGHT = 0.2;
const MAX_Y = 95;

function PropertiesPanel({
    elements,
    selectedId,
    onSelect,
    onUpdateElement,
    onMoveLayer,
    onDeleteElement,
    isBorderVisible,
    onToggleBorder,
    onResetLayout
}) {
    const isBorderSelected = selectedId === BORDER_ID;
    const selected = elements.find((element) => element.id === selectedId);
    const frontToBack = [...elements].reverse();

    const layerItems = frontToBack.map((element, position) => {
        const isHidden = Boolean(element.hidden);
        const isFront = position === 0;
        const isBack = position === frontToBack.length - 1;
        const rowClass = isHidden ? "layer-row layer-row--hidden" : "layer-row";
        const nameClass = element.id === selectedId ? "layer-button layer-button--active" : "layer-button";

        return (
            <li key={element.id} className={rowClass}>
                <button
                    type="button"
                    className={nameClass}
                    onClick={() => onSelect(element.id)}
                    aria-pressed={element.id === selectedId}
                >
                    {element.label}
                </button>
                <button
                    type="button"
                    className="layer-icon"
                    onClick={() => onUpdateElement(element.id, { hidden: !isHidden })}
                    aria-label={isHidden ? `Show ${element.label}` : `Hide ${element.label}`}
                >
                    {isHidden ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                </button>
                <button
                    type="button"
                    className="layer-icon"
                    onClick={() => onMoveLayer(element.id, 1)}
                    disabled={isFront}
                    aria-label={`Bring ${element.label} forward`}
                >
                    <ChevronUp size={14} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className="layer-icon"
                    onClick={() => onMoveLayer(element.id, -1)}
                    disabled={isBack}
                    aria-label={`Send ${element.label} backward`}
                >
                    <ChevronDown size={14} aria-hidden="true" />
                </button>
            </li>
        );
    });

    let controls = <p className="properties-hint">Click an element on the canvas or in the layer stack.</p>;

    if (isBorderSelected) {
        controls = (
            <>
                <p className="selected-name">Border{isBorderVisible ? "" : " (removed)"}</p>
                <p className="properties-hint">
                    The frame comes from the template, and its color follows your Secondary color.
                </p>
                <button
                    type="button"
                    className="delete-button"
                    onClick={() => onDeleteElement(BORDER_ID)}
                    disabled={!isBorderVisible}
                >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove Border</span>
                </button>
                <p className="properties-hint">Removed items stay in the Layer Stack. Click the eye to bring them back.</p>
            </>
        );
    } else if (selected) {
        const hasHeight = selected.h !== undefined;
        const hasScale = !["image", "shape", "asset", "qr"].includes(selected.type);
        const isBuiltIn = !selected.custom;
        const isBuiltInAndHidden = isBuiltIn && Boolean(selected.hidden);

        const fields = [
            { key: "x", label: "X", value: selected.x, min: 0, max: 100 - selected.w, step: 0.5 },
            { key: "y", label: "Y", value: selected.y, min: 0, max: MAX_Y, step: 0.5 },
            {
                key: "w",
                label: "Width",
                value: selected.w,
                min: MIN_WIDTH,
                max: Math.max(MIN_WIDTH, 100 - selected.x),
                step: 0.5
            },
            ...(hasHeight ? [{
                key: "h",
                label: "Height",
                value: selected.h,
                min: MIN_HEIGHT,
                max: Math.max(MIN_HEIGHT, 100 - selected.y),
                step: 0.2
            }] : []),
            ...(hasScale ? [{
                key: "scale",
                label: "Scale",
                value: Math.round((selected.scale ?? 1) * 100),
                min: 50,
                max: 250,
                step: 5
            }] : [])
        ];

        const rows = fields.map((field) => {
            const handleChange = (event) => {
                const raw = Number(event.target.value);
                const value = field.key === "scale" ? raw / 100 : raw;

                onUpdateElement(selected.id, { [field.key]: value });
            };

            return (
                <div key={field.key} className="property-row">
                    <label htmlFor={`prop-${field.key}`}>{field.label}</label>
                    <input
                        id={`prop-${field.key}`}
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={field.value}
                        onChange={handleChange}
                    />
                    <output htmlFor={`prop-${field.key}`}>{Math.round(field.value * 10) / 10}%</output>
                </div>
            );
        });

        controls = (
            <>
                <p className="selected-name">{selected.label}{selected.hidden ? " (hidden)" : ""}</p>
                {rows}
                {selected.type === "shape" && (
                    <div className="property-row">
                        <label htmlFor="prop-fill">Fill</label>
                        <input
                            id="prop-fill"
                            className="property-color"
                            type="color"
                            value={selected.fill}
                            onChange={(event) => onUpdateElement(selected.id, { fill: event.target.value })}
                        />
                        <span></span>
                    </div>
                )}
                <button
                    type="button"
                    className="delete-button"
                    onClick={() => onDeleteElement(selected.id)}
                    disabled={isBuiltInAndHidden}
                >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>{selected.custom ? "Delete Element" : "Remove Element"}</span>
                </button>
                {isBuiltIn && (
                    <p className="properties-hint">
                        Removed items stay in the Layer Stack. Click the eye to bring them back.
                    </p>
                )}
            </>
        );
    }

    return (
        <aside className="panel properties-panel" aria-label="Properties">
            <h2 className="panel-title">Properties</h2>

            <h3 className="section-title">Position &amp; Size</h3>
            {controls}

            <h3 className="section-title properties-section">Layer Stack</h3>
            <ul className="layer-list">
                {layerItems}
                <li className={isBorderVisible ? "layer-row" : "layer-row layer-row--hidden"}>
                    <button
                        type="button"
                        className={isBorderSelected ? "layer-button layer-button--active" : "layer-button"}
                        onClick={() => onSelect(BORDER_ID)}
                        aria-pressed={isBorderSelected}
                    >
                        Border
                    </button>
                    <button
                        type="button"
                        className="layer-icon"
                        onClick={onToggleBorder}
                        aria-label={isBorderVisible ? "Hide Border" : "Show Border"}
                    >
                        {isBorderVisible
                            ? <Eye size={14} aria-hidden="true" />
                            : <EyeOff size={14} aria-hidden="true" />}
                    </button>
                </li>
            </ul>

            <p className="properties-hint">
                Drag to move, drag the side squares to resize, double-click text to edit it, press Delete to remove the selected element, Ctrl+Z to undo, or use the arrow keys (Shift moves faster).
            </p>
            <button type="button" className="reset-button" onClick={onResetLayout}>
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset Layout</span>
            </button>
        </aside>
    );
}

export default PropertiesPanel;