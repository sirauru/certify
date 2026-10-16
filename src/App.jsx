import { useState } from "react";
import Header from "./components/Header";
import TemplateList from "./components/TemplateList";
import CustomizationForm from "./components/CustomizationForm";
import CertificatePreview from "./components/CertificatePreview";
import templates from "./data/templates";
import sampleCertificate from "./data/sampleCertificate";
import "./App.css";

function App() {
    const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0].id);

    return (
        <div className="app">
            <Header />
            <main>
                <h1 className="visually-hidden">Generate Professional Certificates in Seconds</h1>
                <div className="workspace">
                    <TemplateList
                        templates={templates}
                        selectedId={selectedTemplateId}
                        onSelect={setSelectedTemplateId}
                    />
                    <CustomizationForm />
                    <CertificatePreview certificate={sampleCertificate} />
                </div>
            </main>
        </div>
    );
}

export default App;