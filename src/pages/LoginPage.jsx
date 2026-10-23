import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import GoogleButton from "../components/GoogleButton";
import useAuth from "../hooks/useAuth";
import useFormValidation from "../hooks/useFormValidation";
import useGoogleSignIn from "../hooks/useGoogleSignIn";
import useOAuthError from "../hooks/useOAuthError";
import usePageMeta from "../hooks/usePageMeta";
import getAuthErrorMessage from "../lib/authErrors";
import { clearDestination, peekDestination } from "../lib/authRedirect";
import { validateCurrentPassword, validateEmail } from "../lib/validators";

const INITIAL_VALUES = { email: "", password: "" };

const validate = (values) => ({
    email: validateEmail(values.email),
    password: validateCurrentPassword(values.password)
});

function LoginPage() {
    const { user, signIn } = useAuth();

    usePageMeta({
        title: "Log in | Certify",
        description: "Log in to Certify to save and reopen your certificates.",
        noindex: true
    });
    const location = useLocation();
    const form = useFormValidation(INITIAL_VALUES, validate);
    const oauthError = useOAuthError();
    const [formError, setFormError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const destination = location.state?.from?.pathname || peekDestination();
    const google = useGoogleSignIn(destination);

    useEffect(() => {
        if (user) {
            clearDestination();
        }
    }, [user]);

    if (user) {
        return <Navigate to={destination} replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setFormError("");

        if (!form.validateAll(event.currentTarget)) {
            return;
        }

        setIsSubmitting(true);

        const { error } = await signIn(form.values.email.trim(), form.values.password);

        if (error) {
            setFormError(getAuthErrorMessage(error));
        }

        setIsSubmitting(false);
    };

    const message = formError || google.error || oauthError;

    return (
        <AuthLayout
            breadcrumb="Log in"
            title="Welcome back"
            subtitle="Log in to continue designing."
            footerText="Don't have an account?"
            footerLink="/signup"
            footerLabel="Sign up"
        >
            <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <FormField
                    id="login-email"
                    name="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    value={form.values.email}
                    error={form.errors.email}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                />
                <FormField
                    id="login-password"
                    name="password"
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={form.values.password}
                    error={form.errors.password}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                />
                {message && <p className="form-error" role="alert">{message}</p>}
                <button type="submit" className="primary-button" disabled={isSubmitting}>
                    {isSubmitting ? "Logging in..." : "Log in"}
                </button>
            </form>
            <div className="auth-divider"><span>Or log in with</span></div>
            <GoogleButton label="Continue with Google" isLoading={google.isLoading} onClick={google.start} />
        </AuthLayout>
    );
}

export default LoginPage;