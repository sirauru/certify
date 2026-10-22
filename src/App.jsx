import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import "./App.css";

const EditorPage = lazy(() => import("./pages/EditorPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));
const CertificatesPage = lazy(() => import("./pages/CertificatesPage"));
const VerifyPage = lazy(() => import("./pages/VerifyPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function App() {
    return (
        <div className="app">
            <Header />
            <Suspense fallback={<p className="auth-status" role="status">Loading...</p>}>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/editor" element={<EditorPage />} />
                    <Route path="/project/:projectId" element={<EditorPage />} />
                    <Route path="/verify/:code" element={<VerifyPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route element={<ProtectedRoute />}>
                        <Route path="/certificates" element={<CertificatesPage />} />
                    </Route>
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Suspense>
        </div>
    );
}

export default App;