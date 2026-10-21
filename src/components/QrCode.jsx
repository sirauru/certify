import { useMemo } from "react";
import QRCode from "qrcode";

const QUIET_ZONE = 3;

/*  
 * DOCU: Builds the dark-module path and total size of a QR symbol for the text.  
 * @param {string} text - Text to encode  
 * @returns {{size: number, path: string}|null} - SVG path with a quiet zone, or null for empty text  
 *  
 */
function buildSymbol(text) {
    if (!text) {
        return null;
    }

    const { modules } = QRCode.create(text, { errorCorrectionLevel: "M" });
    let path = "";

    for (let row = 0; row < modules.size; row += 1) {
        for (let col = 0; col < modules.size; col += 1) {
            if (modules.get(row, col)) {
                path += `M${col + QUIET_ZONE} ${row + QUIET_ZONE}h1v1h-1z`;
            }
        }
    }

    return { size: modules.size + QUIET_ZONE * 2, path };
}

function QrCode({ text }) {
    const symbol = useMemo(() => buildSymbol(text), [text]);

    if (!symbol) {
        return null;
    }

    return (
        <svg
            className="qr-code"
            viewBox={`0 0 ${symbol.size} ${symbol.size}`}
            role="img"
            aria-label="QR code that opens the verification page"
        >
            <rect width={symbol.size} height={symbol.size} fill="#ffffff" />
            <path d={symbol.path} fill="#000000" shapeRendering="crispEdges" />
        </svg>
    );
}

export default QrCode;