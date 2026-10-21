import { useState } from "react";
import { Navigate, useLocation } from "react-router";
import AuthLayout from "../components/AuthLayout";
import useAuth from "../hooks/useAuth";

function LoginPage() {
    const { user, signIn } = useAuth();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const destination = location.state?.from?.pathname || "/";

    if (user) {
        return <Navigate to={destination} replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage("");
        setIsSubmitting(true);

        const { error } = await signIn(email.trim(), password);

        if (error) {
            setErrorMessage(error.message);
        }

        setIsSubmitting(false);
    };

    return (
        <AuthLayout
            title="Log in"
            footerText="No account yet?"
            footerLink="/signup"
            footerLabel="Sign up"
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label className="form-label" htmlFor="login-email">Email</label>
                    <input
                        id="login-email"
                        className="form-control"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                </div>
                <div className="form-field">
                    <label className="form-label" htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        className="form-control"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>
                {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
                <button type="submit" className="primary-button" disabled={isSubmitting}>
                    {isSubmitting ? "Logging in..." : "Log in"}
                </button>
            </form>
        </AuthLayout>
    );
}

export default LoginPage;