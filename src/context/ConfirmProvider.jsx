import { useCallback, useRef, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import { ConfirmContext } from "./confirmContext";

function ConfirmProvider({ children }) {
    const [request, setRequest] = useState(null);
    const requestRef = useRef(null);

    /*  
     * DOCU: Shows the confirmation dialog and resolves with the user's choice. A request made while one is open cancels the open one.  
     * @param {{title: string, message: string, confirmLabel?: string, cancelLabel?: string, tone?: string}} options - Dialog text; tone "danger" styles the confirm button red  
     * @returns {Promise<boolean>} - True when confirmed, false when cancelled  
     *  
     */
    const confirm = useCallback((options) => new Promise((resolve) => {
        if (requestRef.current) {
            requestRef.current.resolve(false);
        }

        const next = { options, resolve, previousFocus: document.activeElement };

        requestRef.current = next;
        setRequest(next);
    }), []);

    const settle = useCallback((result) => {
        const current = requestRef.current;

        if (!current) {
            return;
        }

        requestRef.current = null;
        setRequest(null);
        current.resolve(result);

        setTimeout(() => {
            if (current.previousFocus && current.previousFocus.isConnected) {
                current.previousFocus.focus();
            }
        }, 0);
    }, []);

    return (
        <ConfirmContext.Provider value={confirm}>
            {children}
            {request && (
                <ConfirmDialog
                    {...request.options}
                    onConfirm={() => settle(true)}
                    onCancel={() => settle(false)}
                />
            )}
        </ConfirmContext.Provider>
    );
}

export default ConfirmProvider;