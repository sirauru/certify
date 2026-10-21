import { RotateCcw } from "lucide-react";
import useSettings from "../hooks/useSettings";
import { PDF_FORMAT_OPTIONS, PDF_QUALITY_OPTIONS, SNAP_OPTIONS } from "../data/settings";
import "./SettingsPanel.css";

const renderOptions = (options) => options.map((option) => (
    <option key={option.value} value={option.value}>{option.label}</option>
));

function SettingsPanel() {
    const { settings, updateSettings, resetSettings } = useSettings();

    return (
        <div className="template-list settings-list">
            <p className="settings-hint">Saved in this browser only.</p>

            <h3 className="settings-group-title">Editor</h3>
            <div className="settings-field">
                <label className="form-label" htmlFor="setting-snap">Snap to grid</label>
                <select
                    id="setting-snap"
                    className="form-control"
                    value={settings.snap}
                    onChange={(event) => updateSettings({ snap: Number(event.target.value) })}
                >
                    {renderOptions(SNAP_OPTIONS)}
                </select>
            </div>
            <label className="settings-check">
                <input
                    type="checkbox"
                    checked={settings.showGrid}
                    onChange={(event) => updateSettings({ showGrid: event.target.checked })}
                />
                <span>Show grid in the editor</span>
            </label>

            <h3 className="settings-group-title">Export</h3>
            <div className="settings-field">
                <label className="form-label" htmlFor="setting-quality">PDF quality</label>
                <select
                    id="setting-quality"
                    className="form-control"
                    value={settings.pdfQuality}
                    onChange={(event) => updateSettings({ pdfQuality: event.target.value })}
                >
                    {renderOptions(PDF_QUALITY_OPTIONS)}
                </select>
            </div>
            <div className="settings-field">
                <label className="form-label" htmlFor="setting-format">PDF image format</label>
                <select
                    id="setting-format"
                    className="form-control"
                    value={settings.pdfFormat}
                    onChange={(event) => updateSettings({ pdfFormat: event.target.value })}
                >
                    {renderOptions(PDF_FORMAT_OPTIONS)}
                </select>
            </div>
            <p className="settings-hint">
                Print is the sharpest but slowest. JPEG makes much smaller files for big batches.
            </p>

            <h3 className="settings-group-title">Saving</h3>
            <label className="settings-check">
                <input
                    type="checkbox"
                    checked={settings.autosave}
                    onChange={(event) => updateSettings({ autosave: event.target.checked })}
                />
                <span>Autosave saved projects</span>
            </label>
            <p className="settings-hint">When off, use the Save button in the header.</p>

            <button type="button" className="reset-button" onClick={resetSettings}>
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset to defaults</span>
            </button>
        </div>
    );
}

export default SettingsPanel;