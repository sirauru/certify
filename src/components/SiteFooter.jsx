import { Link, useLocation } from "react-router";
import "./SiteFooter.css";

function SiteFooter() {
    const { pathname } = useLocation();
    const className = pathname === "/" ? "site-footer site-footer--narrow" : "site-footer";

    return (
        <footer className={className}>
            <p>© {new Date().getFullYear()} Certify</p>
            <nav aria-label="Footer">
                <Link to="/editor">Editor</Link>
                <Link to="/privacy">Privacy</Link>
                <Link to="/terms">Terms</Link>
            </nav>
        </footer>
    );
}

export default SiteFooter;