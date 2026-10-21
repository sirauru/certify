import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_SETTINGS, loadSettings, sanitizeSettings, saveSettings } from "../data/settings";
import { SettingsContext } from "./settingsContext";

function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(loadSettings);

    useEffect(() => {
        saveSettings(settings);
    }, [settings]);

    const updateSettings = useCallback((changes) => {
        setSettings((previous) => sanitizeSettings({ ...previous, ...changes }));
    }, []);

    const resetSettings = useCallback(() => {
        setSettings({ ...DEFAULT_SETTINGS });
    }, []);

    const value = useMemo(
        () => ({ settings, updateSettings, resetSettings }),
        [settings, updateSettings, resetSettings]
    );

    return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export default SettingsProvider;