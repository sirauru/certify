import "./MobileViewTabs.css";

const VIEWS = ["primary", "secondary"];

function MobileViewTabs({ isEditing, value, onChange }) {
    const labels = isEditing ? ["Canvas", "Properties"] : ["Customize", "Preview"];

    const buttons = VIEWS.map((view, index) => (
        <button
            key={view}
            type="button"
            className={value === view ? "mobile-tab mobile-tab--active" : "mobile-tab"}
            aria-pressed={value === view}
            onClick={() => onChange(view)}
        >
            {labels[index]}
        </button>
    ));

    return <div className="mobile-tabs" role="group" aria-label="Switch view">{buttons}</div>;
}

export default MobileViewTabs;