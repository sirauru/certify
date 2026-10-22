import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import AuthProvider from "./context/AuthProvider.jsx";
import SettingsProvider from "./context/SettingsProvider.jsx";
import ConfirmProvider from "./context/ConfirmProvider.jsx";
import App from "./App.jsx";
import "./responsive.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <SettingsProvider>
                    <ConfirmProvider>
                        <App />
                    </ConfirmProvider>
                </SettingsProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);