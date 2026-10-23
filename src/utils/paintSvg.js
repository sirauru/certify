import { Children, cloneElement, isValidElement } from "react";

const PAINT = {
    "a-fill-p": (colors) => ({ fill: colors.primary }),
    "a-fill-s": (colors) => ({ fill: colors.secondary }),
    "a-fill-w": () => ({ fill: "#ffffff" }),
    "a-fill-shade": () => ({ fill: "#000000", fillOpacity: 0.25 }),
    "a-stroke-p": (colors) => ({ fill: "none", stroke: colors.primary, strokeLinecap: "round", strokeLinejoin: "round" }),
    "a-stroke-s": (colors) => ({ fill: "none", stroke: colors.secondary, strokeLinecap: "round", strokeLinejoin: "round" }),
    "a-stroke-w": () => ({ fill: "none", stroke: "#ffffff", strokeLinecap: "round", strokeLinejoin: "round" })
};

/*  
 * DOCU: Replaces color class names in an SVG element tree with explicit fill and stroke attributes.  
 * Explicit colors survive PDF export, where CSS variables can be lost.  
 * @param {*} node - React element, fragment, array, or text  
 * @param {{primary: string, secondary: string}} colors - Colors for the primary and secondary classes  
 * @returns {*} - The same tree with colors written as attributes  
 *  
 */
function paintSvg(node, colors) {
    if (Array.isArray(node)) {
        return Children.map(node, (child) => paintSvg(child, colors));
    }

    if (!isValidElement(node)) {
        return node;
    }

    const { className, children } = node.props;
    const paint = className ? PAINT[className] : null;
    const changes = {};

    if (children !== undefined) {
        changes.children = Children.map(children, (child) => paintSvg(child, colors));
    }

    if (paint) {
        changes.className = undefined;
        Object.assign(changes, paint(colors));
    }

    return cloneElement(node, changes);
}

export default paintSvg;