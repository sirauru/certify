import paintSvg from "../utils/paintSvg";
import "./AssetGraphic.css";

const STAR_POINTS = "50,0 62.34,33.01 97.55,34.55 69.97,56.49 79.39,90.45 50,71 20.61,90.45 30.03,56.49 2.45,34.55 37.66,33.01";
const DARK = "#14161c";

const KINDS = {
    bracket: (tone) => ({
        viewBox: "0 0 100 100",
        body: (
            <path
                d="M5 100 V5 H100"
                className={`a-stroke-${tone}`}
                strokeWidth="10"
                style={{ strokeLinecap: "butt", strokeLinejoin: "miter" }}
            />
        )
    }),
    flourish: () => ({
        viewBox: "0 0 30 30",
        body: (
            <>
                <path d="M0 30 V8 Q0 0 8 0 H30" className="a-stroke-s" strokeWidth="1.6" />
                <path d="M4.5 30 V10 Q4.5 4.5 10 4.5 H30" className="a-stroke-p" strokeWidth="0.6" />
                <circle cx="0" cy="30" r="1.6" className="a-fill-p" />
                <circle cx="30" cy="0" r="1.6" className="a-fill-p" />
                <circle cx="9" cy="9" r="1.4" className="a-fill-s" />
            </>
        )
    }),
    fan: () => ({
        viewBox: "0 0 26 26",
        body: (
            <>
                <path d="M0 0 H26 A26 26 0 0 1 0 26 Z" className="a-fill-s" />
                <path d="M0 0 H20 A20 20 0 0 1 0 20 Z" fill={DARK} />
                <path d="M0 0 H14 A14 14 0 0 1 0 14 Z" className="a-fill-s" />
                <path d="M0 0 H8 A8 8 0 0 1 0 8 Z" fill={DARK} />
            </>
        )
    }),
    star: (tone) => ({
        viewBox: "0 0 100 100",
        body: <polygon points={STAR_POINTS} className={`a-fill-${tone}`} />
    }),
    triangle: (tone) => ({
        viewBox: "0 0 100 100",
        body: <polygon points="0,0 100,0 0,100" className={`a-fill-${tone}`} />
    }),
    quarter: (tone) => ({
        viewBox: "0 0 100 100",
        body: <path d="M0 0 H100 A100 100 0 0 1 0 100 Z" className={`a-fill-${tone}`} />
    }),
    band: () => ({
        viewBox: "0 0 41.5 89",
        body: (
            <>
                <polygon points="0,0 35.5,0 0,76.2" className="a-fill-p" />
                <polygon points="35.5,0 41.5,0 0,89 0,76.2" className="a-fill-s" />
            </>
        )
    }),
    "wave-top": () => ({
        viewBox: "0 0 297 40",
        body: (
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
            </>
        )
    }),
    "wave-bottom": () => ({
        viewBox: "0 164 297 46",
        body: (
            <>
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
        )
    })
};

/*  
 * DOCU: Draws template corner or edge artwork, optionally mirrored.  
 * Mirroring assumes the artwork's view box starts at 0 0, which holds for every mirrored kind.  
 * @param {{kind: string, tone?: string, flipX?: boolean, flipY?: boolean, colors?: object}} props - Artwork name, "primary" or "secondary" tone, mirror flags, and the actual colors. 
 *  
 */
function DecorGraphic({ kind, tone = "primary", flipX = false, flipY = false, colors }) {
    const build = KINDS[kind];

    if (!build) {
        return null;
    }

    const { viewBox, body } = build(tone === "secondary" ? "s" : "p");
    const [, , width, height] = viewBox.split(" ").map(Number);
    const transform = `translate(${flipX ? width : 0} ${flipY ? height : 0}) scale(${flipX ? -1 : 1} ${flipY ? -1 : 1})`;

    return (
        <svg className="asset-graphic" viewBox={viewBox} overflow="visible" aria-hidden="true" focusable="false">
            <g transform={transform}>{colors ? paintSvg(body, colors) : body}</g>
        </svg>
    );
}

export default DecorGraphic;