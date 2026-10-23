import paintSvg from "../utils/paintSvg";
import "./AssetGraphic.css";

/*  
 * DOCU: Builds star points or serrated seal points when the radii are close.  
 * @param {number} cx - Center x  
 * @param {number} cy - Center y  
 * @param {number} outer - Radius of the outer points  
 * @param {number} inner - Radius of the points between them  
 * @param {number} spikes - Number of outer points  
 * @returns {string} - Value for the points attribute of a polygon, with the first point straight up  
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

const stampDots = Array.from({ length: 12 }, (_, index) => {
    const angle = (index * 30 * Math.PI) / 180;

    return (
        <circle
            key={index}
            cx={50 + 42 * Math.cos(angle)}
            cy={50 + 42 * Math.sin(angle)}
            r="1.8"
            className="a-fill-s"
        />
    );
});

const laurelLeaves = Array.from({ length: 8 }, (_, index) => {
    const degrees = 104 + index * 21;
    const angle = (degrees * Math.PI) / 180;
    const x = 60 + 38 * Math.cos(angle);
    const y = 50 + 38 * Math.sin(angle);
    const tilt = degrees + 90 + (index % 2 === 0 ? 38 : -38);

    return (
        <ellipse
            key={index}
            cx={x}
            cy={y}
            rx="9"
            ry="3.8"
            className="a-fill-s"
            transform={`rotate(${tilt} ${x} ${y})`}
        />
    );
});

const laurelBranch = (
    <>
        <path d="M53.4 87.4 A38 38 0 0 1 53.4 12.6" className="a-stroke-p" strokeWidth="2" />
        {laurelLeaves}
    </>
);

const corner = (flipX, flipY) => {
    const transform = `translate(${flipX ? 100 : 0} ${flipY ? 100 : 0}) scale(${flipX ? -1 : 1} ${flipY ? -1 : 1})`;

    return (
        <g transform={transform}>
            <path d="M6 64 V18 Q6 6 18 6 H64" className="a-stroke-p" strokeWidth="3" />
            <path d="M15 54 V26 Q15 15 26 15 H54" className="a-stroke-s" strokeWidth="1.5" />
            <circle cx="6" cy="64" r="3" className="a-fill-p" />
            <circle cx="64" cy="6" r="3" className="a-fill-p" />
        </g>
    );
};

const GRAPHICS = {
    rosette: {
        viewBox: "0 0 100 120",
        body: (
            <>
                <polygon points="30,86 18,118 36,110 46,118 52,90" className="a-fill-p" />
                <polygon points="70,86 82,118 64,110 54,118 48,90" className="a-fill-p" />
                <polygon points={starPoints(50, 50, 48, 43, 24)} className="a-fill-s" />
                <circle cx="50" cy="50" r="35" className="a-stroke-w" strokeWidth="2" />
                <polygon points={starPoints(50, 50, 17, 7.5, 5)} className="a-fill-w" />
            </>
        )
    },
    "star-seal": {
        viewBox: "0 0 100 100",
        body: (
            <>
                <polygon points={starPoints(50, 50, 48, 40, 16)} className="a-fill-s" />
                <circle cx="50" cy="50" r="33" className="a-fill-p" />
                <circle cx="50" cy="50" r="29" className="a-stroke-w" strokeWidth="1.5" />
                <polygon points={starPoints(50, 50, 19, 8, 5)} className="a-fill-w" />
            </>
        )
    },
    stamp: {
        viewBox: "0 0 100 100",
        body: (
            <>
                <circle cx="50" cy="50" r="46" className="a-stroke-p" strokeWidth="3" />
                <circle cx="50" cy="50" r="38" className="a-stroke-p" strokeWidth="1.5" />
                {stampDots}
                <polygon points={starPoints(50, 50, 22, 9, 5)} className="a-fill-s" />
            </>
        )
    },
    banner: {
        viewBox: "0 0 200 60",
        body: (
            <>
                <polygon points="0,16 30,16 30,52 0,52 10,34" className="a-fill-p" />
                <polygon points="200,16 170,16 170,52 200,52 190,34" className="a-fill-p" />
                <polygon points="20,42 30,42 30,52" className="a-fill-shade" />
                <polygon points="180,42 170,42 170,52" className="a-fill-shade" />
                <rect x="20" y="6" width="160" height="36" className="a-fill-s" />
            </>
        )
    },
    "award-ribbon": {
        viewBox: "0 0 60 120",
        body: (
            <>
                <polygon points="10,0 50,0 50,115 30,98 10,115" className="a-fill-s" />
                <polygon points="26,0 34,0 34,101.4 30,98 26,101.4" className="a-fill-p" />
            </>
        )
    },
    "divider-diamond": {
        viewBox: "0 0 300 20",
        body: (
            <>
                <rect x="0" y="9" width="124" height="2" className="a-fill-s" />
                <rect x="176" y="9" width="124" height="2" className="a-fill-s" />
                <polygon points="132,6 136,10 132,14 128,10" className="a-fill-s" />
                <polygon points="168,6 172,10 168,14 164,10" className="a-fill-s" />
                <polygon points="150,1 159,10 150,19 141,10" className="a-fill-p" />
            </>
        )
    },
    "divider-flourish": {
        viewBox: "0 0 300 30",
        body: (
            <>
                <path
                    d="M6 15 H106 C122 15 128 4 150 4 C172 4 178 15 194 15 H294"
                    className="a-stroke-s"
                    strokeWidth="2"
                />
                <circle cx="6" cy="15" r="3" className="a-fill-p" />
                <circle cx="294" cy="15" r="3" className="a-fill-p" />
                <circle cx="150" cy="19" r="3" className="a-fill-p" />
            </>
        )
    },
    "corner-tl": { viewBox: "0 0 100 100", body: corner(false, false) },
    "corner-tr": { viewBox: "0 0 100 100", body: corner(true, false) },
    "corner-bl": { viewBox: "0 0 100 100", body: corner(false, true) },
    "corner-br": { viewBox: "0 0 100 100", body: corner(true, true) },
    star: {
        viewBox: "0 0 100 100",
        body: <polygon points={starPoints(50, 52, 46, 19, 5)} className="a-fill-s" />
    },
    trophy: {
        viewBox: "0 0 100 100",
        body: (
            <>
                <path d="M26 22 H13 C13 38 19 46 30 48" className="a-stroke-s" strokeWidth="5" />
                <path d="M74 22 H87 C87 38 81 46 70 48" className="a-stroke-s" strokeWidth="5" />
                <path d="M26 16 H74 V40 C74 56 63 64 50 64 C37 64 26 56 26 40 Z" className="a-fill-s" />
                <polygon points={starPoints(50, 38, 12, 5, 5)} className="a-fill-w" />
                <rect x="45" y="64" width="10" height="14" className="a-fill-p" />
                <rect x="30" y="78" width="40" height="10" rx="2" className="a-fill-p" />
            </>
        )
    },
    check: {
        viewBox: "0 0 100 100",
        body: (
            <>
                <circle cx="50" cy="50" r="46" className="a-fill-s" />
                <path d="M28 52 L44 68 L74 34" className="a-stroke-w" strokeWidth="9" />
            </>
        )
    },
    laurel: {
        viewBox: "0 0 120 100",
        body: (
            <>
                {laurelBranch}
                <g transform="translate(120 0) scale(-1 1)">{laurelBranch}</g>
            </>
        )
    }
};

function AssetGraphic({ assetId, className, colors }) {
    const graphic = GRAPHICS[assetId];

    if (!graphic) {
        return null;
    }

    return (
        <svg
            className={className}
            viewBox={graphic.viewBox}
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
        >
            {colors ? paintSvg(graphic.body, colors) : graphic.body}
        </svg>
    );
}

export default AssetGraphic;