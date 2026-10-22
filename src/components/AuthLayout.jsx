import { Link } from "react-router";
import Breadcrumb from "./Breadcrumb";
import "./AuthLayout.css";

function AuthLayout({ breadcrumb, title, subtitle, footerText, footerLink, footerLabel, children }) {
    return (
        <main className="auth-page">
            <div className="auth-column">
                <Breadcrumb items={[{ label: "Home", to: "/" }, { label: breadcrumb }]} />
                <section className="panel auth-panel" aria-labelledby="auth-title">
                    <h1 id="auth-title" className="auth-title">{title}</h1>
                    {subtitle && <p className="auth-subtitle">{subtitle}</p>}
                    {children}
                    <p className="auth-footer">
                        {footerText} <Link to={footerLink}>{footerLabel}</Link>
                    </p>
                </section>
                <p className="auth-guest"><Link to="/editor">Continue as a guest</Link></p>
            </div>
        </main>
    );
}

export default AuthLayout;