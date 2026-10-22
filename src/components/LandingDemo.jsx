import { useMemo, useState } from "react";
import CertificateView from "./CertificateView";
import templates from "../data/templates";
import { createPage } from "../data/pages";
import getPageElements from "../utils/pageElements";

const NAME_MAX = 40;

function LandingDemo() {
    const [templateId, setTemplateId] = useState(templates[0].id);
    const [name, setName] = useState("");
    const template = templates.find((item) => item.id === templateId);
    const basePage = useMemo(() => createPage(0, template), [template]);
    const page = useMemo(() => ({
        ...basePage,
        formData: { ...basePage.formData, recipientName: name.trim() }
    }), [basePage, name]);
    const elements = useMemo(() => getPageElements(page), [page]);

    const chips = templates.map((item) => (
        <button
            key={item.id}
            type="button"
            className={item.id === templateId ? "demo-chip demo-chip--active" : "demo-chip"}
            aria-pressed={item.id === templateId}
            onClick={() => setTemplateId(item.id)}
        >
            {item.name}
        </button>
    ));

    return (
        <div className="demo">
            <div className="demo-controls">
                <div className="demo-field">
                    <label className="demo-label" htmlFor="demo-name">Try it: type a name</label>
                    <input
                        id="demo-name"
                        className="demo-input"
                        type="text"
                        maxLength={NAME_MAX}
                        placeholder="Jane Doe"
                        autoComplete="off"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                </div>
                <div className="demo-chips" role="group" aria-label="Template">{chips}</div>
            </div>
            <CertificateView
                formData={page.formData}
                template={template}
                elements={elements}
                isEditing={false}
                showBorder={page.isBorderVisible}
            />
        </div>
    );
}

export default LandingDemo;