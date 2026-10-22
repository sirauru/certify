import { useContext } from "react";
import { ConfirmContext } from "../context/confirmContext";

/*  
 * DOCU: Returns the function that opens the confirmation dialog.  
 * @returns {function(object): Promise<boolean>} - Confirm function; see ConfirmProvider for its options  
 * @throws {Error} - When used outside ConfirmProvider  
 *  
 */
function useConfirm() {
    const confirm = useContext(ConfirmContext);

    if (!confirm) {
        throw new Error("useConfirm must be used inside ConfirmProvider.");
    }

    return confirm;
}

export default useConfirm;