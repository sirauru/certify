import { Link } from "react-router";
import "./AuthLayout.css";

function AuthLayout({ title, footerText, footerLink, footerLabel, children }) {
    return (
        <main className="auth-page">
            <section className="panel auth-panel" aria-labelledby="auth-title">
                <h1 id="auth-title" className="auth-title">{title}</h1>
                {children}
                <p className="auth-footer">
                    {footerText} <Link to={footerLink}>{footerLabel}</Link>
                </p>
            </section>
        </main>
    );
}

export default AuthLayout;