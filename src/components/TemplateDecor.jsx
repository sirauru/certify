const ROYAL_CORNERS = [
    "translate(15 15)",
    "translate(282 15) scale(-1 1)",
    "translate(15 195) scale(1 -1)",
    "translate(282 195) scale(-1 -1)"
];

const CORNER_ORIGINS = [
    undefined,
    "translate(297 0) scale(-1 1)",
    "translate(0 210) scale(1 -1)",
    "translate(297 210) scale(-1 -1)"
];

/*  
 * DOCU: Builds the points of a star polygon with its first point straight up.  
 * @param {number} cx - Center x  
 * @param {number} cy - Center y  
 * @param {number} outer - Radius of the outer points  
 * @param {number} inner - Radius of the points between them  
 * @param {number} spikes - Number of outer points  
 * @returns {string} - Value for the points attribute of a polygon  
 *  
 */
function starPoints(cx, cy, outer, inner, spikes) {
    const points = [];

    for (let index = 0; index < spikes * 2; index += 1) {
        const radius = index % 2 === 0 ? outer : inner;
        const angle = (Math.PI / spikes) * index - Math.PI / 2;

        points.push(`${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`);
    }

    return points.join(" ");
}

const DECOR = {
    "royal-diploma": ROYAL_CORNERS.map((transform) => (
        <g key={transform} transform={transform}>
            <path d="M0 30 V8 Q0 0 8 0 H30" className="a-stroke-s" strokeWidth="1.6" />
            <path d="M4.5 30 V10 Q4.5 4.5 10 4.5 H30" className="a-stroke-p" strokeWidth="0.6" />
            <circle cx="0" cy="30" r="1.6" className="a-fill-p" />
            <circle cx="30" cy="0" r="1.6" className="a-fill-p" />
            <circle cx="9" cy="9" r="1.4" className="a-fill-s" />
        </g>
    )),
    "gold-luxury": CORNER_ORIGINS.map((transform, index) => (
        <g key={index} transform={transform}>
            <path d="M0 0 H26 A26 26 0 0 1 0 26 Z" className="a-fill-s" />
            <path d="M0 0 H20 A20 20 0 0 1 0 20 Z" fill="#14161c" />
            <path d="M0 0 H14 A14 14 0 0 1 0 14 Z" className="a-fill-s" />
            <path d="M0 0 H8 A8 8 0 0 1 0 8 Z" fill="#14161c" />
        </g>
    )),
    "creative-wave": (
        <>
            <path
                d="M0 0 H297 V26 C262 38 228 12 186 11 C146 10 112 8 74 17 C44 24 20 36 0 40 Z"
                className="a-fill-p"
                opacity="0.9"
            />
            <path
                d="M0 0 H297 V15 C258 26 222 5 182 5 C140 5 106 3 70 10 C40 16 18 26 0 28 Z"
                className="a-fill-s"
            />
            <path
                d="M0 210 V166 C20 174 30 198 62 201 C108 205 160 194 210 199 C250 203 276 184 297 172 V210 Z"
                className="a-fill-p"
                opacity="0.9"
            />
            <path
                d="M0 210 V184 C22 190 34 205 66 207 C112 209 160 200 212 204 C252 207 278 196 297 188 V210 Z"
                className="a-fill-s"
            />
        </>
    ),
    "star-student": (
        <>
            <polygon points={starPoints(22, 22, 11, 4.6, 5)} className="a-fill-s" />
            <polygon points={starPoints(276, 24, 7, 3, 5)} className="a-fill-p" opacity="0.85" />
            <polygon points={starPoints(25, 188, 7, 3, 5)} className="a-fill-p" opacity="0.85" />
            <polygon points={starPoints(274, 186, 9, 3.8, 5)} className="a-fill-s" />
        </>
    )
};

function TemplateDecor({ templateId }) {
    const content = DECOR[templateId];

    if (!content) {
        return null;
    }

    return (
        <svg className="template-decor" viewBox="0 0 297 210" aria-hidden="true" focusable="false">
            {content}
        </svg>
    );
}

export default TemplateDecor;