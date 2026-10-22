import { Link } from "react-router";
import "./PagePlaceholder.css";

function PagePlaceholder({ title, children }) {
    return (
        <main className="placeholder-page">
            <section className="panel placeholder-panel">
                <h1 className="placeholder-title">{title}</h1>
                <p className="placeholder-text">{children}</p>
                <Link className="placeholder-link" to="/editor">Back to editor</Link>
            </section>
        </main>
    );
}

export default PagePlaceholder;