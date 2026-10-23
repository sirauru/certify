/*  
 * DOCU: Sorts elements by saved layer order; unlisted decor goes behind, other unlisted elements on top.  
 * @param {Array<object>} elements - Elements in their default order, each with an id  
 * @param {string[]} layerOrder - Saved element ids from back to front, or an empty array for the default order  
 * @returns {Array<object>} - Elements from back to front, which is also the order they are drawn in  
 *  
 */
function applyLayerOrder(elements, layerOrder) {
    const elementById = new Map(elements.map((element) => [element.id, element]));
    const ordered = layerOrder
        .filter((id) => elementById.has(id))
        .map((id) => elementById.get(id));
    const unordered = elements.filter((element) => !layerOrder.includes(element.id));

    const behind = unordered.filter((element) => element.type === "decor");
    const front = unordered.filter((element) => element.type !== "decor");

    return [...behind, ...ordered, ...front];
}

export default applyLayerOrder;