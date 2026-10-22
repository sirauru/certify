import { Link } from "react-router";
import "./Breadcrumb.css";

function Breadcrumb({ items }) {
    const entries = items.map((item, index) => {
        const isCurrent = index === items.length - 1;

        return (
            <li key={`${item.label}-${index}`}>
                {isCurrent || !item.to
                    ? <span aria-current={isCurrent ? "page" : undefined}>{item.label}</span>
                    : <Link to={item.to}>{item.label}</Link>}
            </li>
        );
    });

    return (
        <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>{entries}</ol>
        </nav>
    );
}

export default Breadcrumb;