import Breadcrumb from "./Breadcrumb";
import { LEGAL_UPDATED, SITE_NEEDS_SETUP } from "../data/site";
import "./LegalLayout.css";

function LegalLayout({ title, children }) {
  return (
    <main className="legal">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: title }]} />
      <h1 className="legal-title">{title}</h1>
      <p className="legal-updated">Last updated: {LEGAL_UPDATED}</p>
      {import.meta.env.DEV && SITE_NEEDS_SETUP && (
        <p className="legal-warning" role="note">
          Missing name, contact email, and governing law in src/data/site.js.
        </p>
      )}
      {children}
    </main>
  );
}

export default LegalLayout;
