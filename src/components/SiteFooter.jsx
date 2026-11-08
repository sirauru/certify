import { Link, useLocation } from "react-router";
import "./SiteFooter.css";

function SiteFooter() {
    const { pathname } = useLocation();
    const className = pathname === "/" ? "site-footer site-footer--narrow" : "site-footer";

    return (
        <footer className={className}>
            <p>© 2026 JCS</p>
            <div className="site-footer__links">
                <div className="site-footer__useful-links">
                    <span>Other useful links:</span>
                    <a href="https://klickt.go-live.me/" target="_blank" rel="noopener noreferrer">
                        Klickt
                        <svg
                            width="9"
                            height="9"
                            viewBox="0 0 10 10"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M3 1.5H8.5V7M8.5 1.5L1.5 8.5"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                    <a href="https://debounce-jcs.vercel.app/" target="_blank" rel="noopener noreferrer">
                        Debounce
                        <svg
                            width="9"
                            height="9"
                            viewBox="0 0 10 10"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M3 1.5H8.5V7M8.5 1.5L1.5 8.5"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                </div>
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