import getDefaultElements from "../data/defaultLayout";
import applyLayerOrder from "./layerOrder";

/*  
 * DOCU: Builds page elements from built-ins, layout changes, and added elements in layer order.  
 * @param {object} page - Page object from the pages list  
 * @returns {Array<object>} - Elements from back to front  
 *  
 */
function getPageElements(page) {
    const builtIn = getDefaultElements(page.formData, page.templateId).map((element) => (
        page.layoutOverrides[element.id] ? { ...element, ...page.layoutOverrides[element.id] } : element
    ));

    return applyLayerOrder([...builtIn, ...page.customElements], page.layerOrder);
}

export default getPageElements;