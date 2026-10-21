import { useState } from "react";
import { Navigate } from "react-router";
import AuthLayout from "../components/AuthLayout";
import useAuth from "../hooks/useAuth";

const MIN_PASSWORD_LENGTH = 8;

function SignupPage() {
    const { user, signUp } = useAuth();
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [notice, setNotice] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (user) {
        return <Navigate to="/" replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage("");
        setNotice("");
        setIsSubmitting(true);

        const { data, error } = await signUp(email.trim(), password, displayName.trim());

        if (error) {
            setErrorMessage(error.message);
        } else if (!data.session) {
            setNotice("Check your email to confirm your account, then log in.");
        }

        setIsSubmitting(false);
    };

    return (
        <AuthLayout
            title="Sign up"
            footerText="Already have an account?"
            footerLink="/login"
            footerLabel="Log in"
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label className="form-label" htmlFor="signup-name">Name</label>
                    <input
                        id="signup-name"
                        className="form-control"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        required
                        value={displayName}
                        onChange={(event) => setDisplayName(event.target.value)}
                    />
                </div>
                <div className="form-field">
                    <label className="form-label" htmlFor="signup-email">Email</label>
                    <input
                        id="signup-email"
                        className="form-control"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                </div>
                <div className="form-field">
                    <label className="form-label" htmlFor="signup-password">Password</label>
                    <input
                        id="signup-password"
                        className="form-control"
                        type="password"
                        autoComplete="new-password"
                        minLength={MIN_PASSWORD_LENGTH}
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>
                {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
                {notice && <p className="auth-notice" role="status">{notice}</p>}
                <button type="submit" className="primary-button" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account..." : "Create account"}
                </button>
            </form>
        </AuthLayout>
    );
}

export default SignupPage;