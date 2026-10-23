import "./Logo.css";

function Logo({ variant = "light", accent }) {
    return (
        <div className="logo">
            <svg
                className="logo-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke={accent || "currentColor"}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M20 12a8 8 0 1 1-2.6-5.9" />
                <path d="M9 12.5l2.2 2.2L15.5 10" />
            </svg>
            <span className={`logo-text logo-text--${variant}`}>Certify</span>
        </div>
    );
}

export default Logo;