const STORAGE_KEY = "certify-settings";

const DEFAULT_SETTINGS = {
    snap: 0,
    showGrid: false,
    pdfQuality: "high",
    pdfFormat: "png",
    autosave: true
};

const SNAP_OPTIONS = [
    { value: 0, label: "Off" },
    { value: 1, label: "1%" },
    { value: 2.5, label: "2.5%" },
    { value: 5, label: "5%" }
];

const PDF_QUALITY_OPTIONS = [
    { value: "standard", label: "Standard", width: 1400 },
    { value: "high", label: "High", width: 2000 },
    { value: "print", label: "Print", width: 3000 }
];

const PDF_FORMAT_OPTIONS = [
    { value: "png", label: "Sharp (PNG)" },
    { value: "jpeg", label: "Smaller file (JPEG)" }
];

/*  
 * DOCU: Returns settings with every value checked against its allowed options; unknown values fall back to defaults.  
 * @param {object|null} raw - Stored or changed settings  
 * @returns {object} - Valid settings  
 *  
 */
function sanitizeSettings(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const pick = (value, options, fallback) => (
        options.some((option) => option.value === value) ? value : fallback
    );

    return {
        snap: pick(source.snap, SNAP_OPTIONS, DEFAULT_SETTINGS.snap),
        showGrid: source.showGrid === true,
        pdfQuality: pick(source.pdfQuality, PDF_QUALITY_OPTIONS, DEFAULT_SETTINGS.pdfQuality),
        pdfFormat: pick(source.pdfFormat, PDF_FORMAT_OPTIONS, DEFAULT_SETTINGS.pdfFormat),
        autosave: source.autosave !== false
    };
}

/*  
 * DOCU: Reads settings from localStorage; returns defaults when nothing valid is stored or storage is blocked.  
 * @returns {object} - Valid settings  
 *  
 */
function loadSettings() {
    try {
        return sanitizeSettings(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings(settings) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
        return;
    }
}

/*  
 * DOCU: Returns the PDF page image width in pixels for a quality name.  
 * @param {string} quality - "standard", "high", or "print"  
 * @returns {number} - Width in pixels; "high" when the name is unknown  
 *  
 */
function getQualityWidth(quality) {
    const match = PDF_QUALITY_OPTIONS.find((option) => option.value === quality);

    return (match || PDF_QUALITY_OPTIONS[1]).width;
}

export {
    DEFAULT_SETTINGS,
    PDF_FORMAT_OPTIONS,
    PDF_QUALITY_OPTIONS,
    SNAP_OPTIONS,
    getQualityWidth,
    loadSettings,
    sanitizeSettings,
    saveSettings
};