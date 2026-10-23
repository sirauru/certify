import { useState } from "react";
import { Link, Navigate } from "react-router";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import GoogleButton from "../components/GoogleButton";
import PasswordRules from "../components/PasswordRules";
import useAuth from "../hooks/useAuth";
import useFormValidation from "../hooks/useFormValidation";
import useGoogleSignIn from "../hooks/useGoogleSignIn";
import useOAuthError from "../hooks/useOAuthError";
import usePageMeta from "../hooks/usePageMeta";
import getAuthErrorMessage from "../lib/authErrors";
import {
    validateConfirmPassword,
    validateEmail,
    validateName,
    validateNewPassword
} from "../lib/validators";

const INITIAL_VALUES = { firstName: "", lastName: "", email: "", password: "", confirm: "" };
const EXISTS_MESSAGE = "An account with this email already exists. Try logging in instead.";

const validate = (values) => ({
    firstName: validateName(values.firstName, "first name"),
    lastName: validateName(values.lastName, "last name"),
    email: validateEmail(values.email),
    password: validateNewPassword(values.password),
    confirm: validateConfirmPassword(values.confirm, values.password)
});

function SignupPage() {
    const { user, signUp } = useAuth();

    usePageMeta({
        title: "Sign up | Certify",
        description: "Create a free Certify account to save and reopen your certificates.",
        noindex: true
    });
    const form = useFormValidation(INITIAL_VALUES, validate);
    const oauthError = useOAuthError();
    const google = useGoogleSignIn("/editor");
    const [formError, setFormError] = useState("");
    const [notice, setNotice] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (user) {
        return <Navigate to="/editor" replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        const formElement = event.currentTarget;

        setFormError("");
        setNotice("");

        if (!form.validateAll(formElement)) {
            return;
        }

        setIsSubmitting(true);

        const { data, error } = await signUp(
            form.values.email.trim(),
            form.values.password,
            form.values.firstName.trim(),
            form.values.lastName.trim()
        );

        if (error) {
            if (error.code === "user_already_exists" || error.code === "email_exists") {
                form.setServerError("email", EXISTS_MESSAGE);
                formElement.elements.email.focus();
            } else if (error.code === "weak_password") {
                form.setServerError("password", "Choose a stronger password.");
                formElement.elements.password.focus();
            } else {
                setFormError(getAuthErrorMessage(error));
            }
        } else if (data.user?.identities?.length === 0) {
            form.setServerError("email", EXISTS_MESSAGE);
            formElement.elements.email.focus();
        } else if (!data.session) {
            setNotice("Check your email to confirm your account, then log in.");
        }

        setIsSubmitting(false);
    };

    const message = formError || google.error || oauthError;

    return (
        <AuthLayout
            breadcrumb="Sign up"
            title="Create your account"
            subtitle="Start designing your own certificates."
            footerText="Already have an account?"
            footerLink="/login"
            footerLabel="Log in"
        >
            <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <div className="auth-name-row">
                    <FormField
                        id="signup-first-name"
                        name="firstName"
                        label="First name"
                        autoComplete="given-name"
                        maxLength={40}
                        required
                        value={form.values.firstName}
                        error={form.errors.firstName}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                    />
                    <FormField
                        id="signup-last-name"
                        name="lastName"
                        label="Last name"
                        autoComplete="family-name"
                        maxLength={40}
                        required
                        value={form.values.lastName}
                        error={form.errors.lastName}
                        onChange={form.handleChange}
                        onBlur={form.handleBlur}
                    />
                </div>
                <FormField
                    id="signup-email"
                    name="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={254}
                    required
                    value={form.values.email}
                    error={form.errors.email}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                />
                <FormField
                    id="signup-password"
                    name="password"
                    label="Password"
                    type="password"
                    autoComplete="new-password"
                    required
                    describedBy="signup-password-rules"
                    value={form.values.password}
                    error={form.errors.password}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                >
                    <PasswordRules id="signup-password-rules" password={form.values.password} />
                </FormField>
                <FormField
                    id="signup-confirm"
                    name="confirm"
                    label="Confirm password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={form.values.confirm}
                    error={form.errors.confirm}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                />
                {message && <p className="form-error" role="alert">{message}</p>}
                {notice && <p className="auth-notice" role="status">{notice}</p>}
                <button type="submit" className="primary-button" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account..." : "Create account"}
                </button>
            </form>
            <div className="auth-divider"><span>Or sign up with</span></div>
            <GoogleButton label="Continue with Google" isLoading={google.isLoading} onClick={google.start} />
            <p className="auth-consent">
                By signing up, you agree to the <Link to="/terms">Terms</Link> and{" "}
                <Link to="/privacy">Privacy Policy</Link>.
            </p>
        </AuthLayout>
    );
}

export default SignupPage;