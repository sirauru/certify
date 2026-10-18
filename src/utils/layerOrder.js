/*  
 * DOCU: Sorts elements by a saved layer order. Elements missing from the saved order go on top, in their default order.  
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

    return [...ordered, ...unordered];
}

export default applyLayerOrder;