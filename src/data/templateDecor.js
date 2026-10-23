const WIDTH = 297;
const HEIGHT = 210;

const SIDES = [
    { key: "tl", name: "Top Left", flipX: false, flipY: false },
    { key: "tr", name: "Top Right", flipX: true, flipY: false },
    { key: "bl", name: "Bottom Left", flipX: false, flipY: true },
    { key: "br", name: "Bottom Right", flipX: true, flipY: true }
];

/*  
 * DOCU: Converts a box in certificate design units (297 x 210) to layout percentages.  
 * @param {number} x - Left edge  
 * @param {number} y - Top edge  
 * @param {number} width - Box width  
 * @returns {{x: number, y: number, w: number}} - Position and width in percent of the certificate  
 *  
 */
function box(x, y, width) {
    return { x: (x / WIDTH) * 100, y: (y / HEIGHT) * 100, w: (width / WIDTH) * 100 };
}

/*  
 * DOCU: Builds one decor element.  
 * @param {string} templateId - Owning template; keeps ids unique per template  
 * @param {string} key - Position key such as "tl"  
 * @param {string} kind - Artwork name drawn by DecorGraphic  
 * @param {string} label - Name shown in the layer stack  
 * @param {object} position - Result of box()  
 * @param {object} [extra] - Tone, flips, or default opacity  
 * @returns {object} - Layout element of type "decor"  
 *  
 */
function piece(templateId, key, kind, label, position, extra = {}) {
    return { id: `decor-${templateId}-${key}`, type: "decor", kind, label, ...position, ...extra };
}

/*  
 * DOCU: Builds the same piece in all four corners, mirrored.  
 * @param {string} templateId - Owning template  
 * @param {string} kind - Artwork name  
 * @param {string} label - Name prefix; the corner name is appended  
 * @param {number} size - Piece width and height in design units  
 * @param {number} inset - Distance from the certificate edge in design units  
 * @param {object} [extra] - Tone or default opacity shared by the four pieces  
 * @returns {object[]} - Four decor elements  
 *  
 */
function corners(templateId, kind, label, size, inset, extra = {}) {
    return SIDES.map((side) => {
        const x = side.flipX ? WIDTH - inset - size : inset;
        const y = side.flipY ? HEIGHT - inset - size : inset;

        return piece(templateId, side.key, kind, `${label} ${side.name}`, box(x, y, size), {
            ...extra,
            flipX: side.flipX,
            flipY: side.flipY
        });
    });
}

const DECOR = {
    "academic-excellence": (id) => corners(id, "bracket", "Corner", 14.85, 6.24, { tone: "primary" }),
    "outstanding-achievement": (id) => corners(id, "bracket", "Corner", 14.85, 4.31, { tone: "primary" }),
    "tech-bootcamp": (id) => corners(id, "bracket", "Corner", 17.82, 4.6, { tone: "secondary" }),
    "royal-diploma": (id) => corners(id, "flourish", "Flourish", 30, 15),
    "gold-luxury": (id) => corners(id, "fan", "Fan", 26, 0),
    "course-completion": (id) => [
        piece(id, "tl", "triangle", "Corner Triangle Top Left", box(0, 0, 45.6), { tone: "secondary" }),
        piece(id, "br", "triangle", "Corner Triangle Bottom Right", box(WIDTH - 45.6, HEIGHT - 45.6, 45.6), {
            tone: "primary",
            flipX: true,
            flipY: true
        })
    ],
    "workshop-participation": (id) => [
        piece(id, "tl", "quarter", "Circle Top Left", box(0, 0, 80), { tone: "secondary", opacity: 0.55 }),
        piece(id, "br", "quarter", "Circle Bottom Right", box(WIDTH - 94.6, HEIGHT - 94.6, 94.6), {
            tone: "primary",
            opacity: 0.35,
            flipX: true,
            flipY: true
        }),
        piece(id, "tr", "quarter", "Circle Top Right", box(WIDTH - 43.6, 0, 43.6), {
            tone: "secondary",
            opacity: 0.25,
            flipX: true
        })
    ],
    "corporate-merit": (id) => [
        piece(id, "tl", "band", "Corner Band Top Left", box(0, 0, 41.5)),
        piece(id, "br", "band", "Corner Band Bottom Right", box(WIDTH - 41.5, HEIGHT - 89, 41.5), {
            flipX: true,
            flipY: true
        })
    ],
    "creative-wave": (id) => [
        piece(id, "top", "wave-top", "Wave Top", box(0, 0, WIDTH)),
        piece(id, "bottom", "wave-bottom", "Wave Bottom", box(0, 164, WIDTH))
    ],
    "star-student": (id) => [
        piece(id, "tl", "star", "Star Top Left", box(11, 11, 22), { tone: "secondary" }),
        piece(id, "tr", "star", "Star Top Right", box(269, 17, 14), { tone: "primary", opacity: 0.85 }),
        piece(id, "bl", "star", "Star Bottom Left", box(18, 181, 14), { tone: "primary", opacity: 0.85 }),
        piece(id, "br", "star", "Star Bottom Right", box(265, 177, 18), { tone: "secondary" })
    ]
};

/*  
 * DOCU: Returns the corner and edge artwork of a template as layout elements.  
 * @param {string} templateId - Template id  
 * @returns {object[]} - Decor elements, or an empty list when the template has none  
 *  
 */
function getTemplateDecor(templateId) {
    const build = DECOR[templateId];

    return build ? build(templateId) : [];
}

export default getTemplateDecor;