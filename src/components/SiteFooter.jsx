import { Link, useLocation } from "react-router";
import "./SiteFooter.css";

function SiteFooter() {
    const { pathname } = useLocation();
    const className = pathname === "/" ? "site-footer site-footer--narrow" : "site-footer";

    return (
        <footer className={className}>
            <p>© 2026 JCS</p>
            <div className="site-footer__links">
                <nav aria-label="Footer">
                    <Link to="/editor">Editor</Link>
                    <Link to="/privacy">Privacy</Link>
                    <Link to="/terms">Terms</Link>
                </nav>
            </div>
        </footer>
    );
}

export default SiteFooter;