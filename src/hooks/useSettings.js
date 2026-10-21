import { useContext } from "react";
import { SettingsContext } from "../context/settingsContext";

/*  
 * DOCU: Returns the settings and the actions to change or reset them.  
 * @returns {{settings: object, updateSettings: function, resetSettings: function}} - Settings state and actions  
 * @throws {Error} - When used outside SettingsProvider  
 *  
 */
function useSettings() {
    const value = useContext(SettingsContext);

    if (!value) {
        throw new Error("useSettings must be used inside SettingsProvider.");
    }

    return value;
}

export default useSettings;