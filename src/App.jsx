import { Route, Routes } from "react-router";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import EditorPage from "./pages/EditorPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CertificatesPage from "./pages/CertificatesPage";
import NotFoundPage from "./pages/NotFoundPage";
import VerifyPage from "./pages/VerifyPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import SiteFooter from "./components/SiteFooter";
import "./App.css";

function App() {
    return (
        <div className="app">
            <Header />
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/editor" element={<EditorPage />} />
                <Route path="/project/:projectId" element={<EditorPage />} />
                <Route path="/verify/:code" element={<VerifyPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/certificates" element={<CertificatesPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <SiteFooter />
        </div>
    );
}

export default App;