import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import { BadgeCheck } from "lucide-react";
import CertificateView from "../components/CertificateView";
import PagePlaceholder from "../components/PagePlaceholder";
import templates from "../data/templates";
import { pageFromRow, sanitizePublicPage } from "../lib/projectData";
import { fetchCertificateByCode } from "../lib/verify";
import usePageMeta from "../hooks/usePageMeta";
import getPageElements from "../utils/pageElements";
import "./VerifyPage.css";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "long" });

function VerifyPage() {
    const { code } = useParams();

    usePageMeta({
        title: "Certificate | Certify",
        description: "A certificate saved on Certify.",
        noindex: true
    });
    const [result, setResult] = useState({ code: null, certificate: null, hasError: false });

    useEffect(() => {
        let isCancelled = false;

        fetchCertificateByCode(code)
            .then((certificate) => {
                if (!isCancelled) {
                    setResult({ code, certificate, hasError: false });
                }
            })
            .catch((error) => {
                console.error(error);

                if (!isCancelled) {
                    setResult({ code, certificate: null, hasError: true });
                }
            });

        return () => {
            isCancelled = true;
        };
    }, [code]);

    const preview = useMemo(() => {
        if (!result.certificate) {
            return null;
        }

        const page = sanitizePublicPage(pageFromRow(
            {
                id: code,
                template_id: result.certificate.template_id,
                verify_code: code,
                data: result.certificate.data
            },
            0
        ));

        return {
            page,
            template: templates.find((item) => item.id === page.templateId),
            elements: getPageElements(page)
        };
    }, [result.certificate, code]);

    if (result.code !== code) {
        return <p className="auth-status" role="status">Checking certificate...</p>;
    }

    if (result.hasError) {
        return <PagePlaceholder title="Couldn't check this certificate">Please try again in a moment.</PagePlaceholder>;
    }

    if (!preview) {
        return (
            <PagePlaceholder title="Certificate not found">
                This code doesn't match any certificate. Check the link, or ask the issuer for a new one.
            </PagePlaceholder>
        );
    }

    const { recipient_name: recipientName, issued_at: issuedAt } = result.certificate;
    const issuedOn = dateFormat.format(new Date(issuedAt));

    return (
        <main className="verify-page">
            <section className="panel" aria-labelledby="verify-title">
                <div className="verify-banner">
                    <BadgeCheck className="verify-icon" size={28} aria-hidden="true" />
                    <div>
                        <h1 id="verify-title" className="verify-title">Certificate found</h1>
                        <p className="verify-meta">
                            {recipientName ? `Issued to ${recipientName} · ` : "Issued "}
                            {recipientName ? issuedOn : `on ${issuedOn}`}
                        </p>
                    </div>
                </div>
                <CertificateView
                    formData={preview.page.formData}
                    template={preview.template}
                    elements={preview.elements}
                    isEditing={false}
                    showBorder={preview.page.isBorderVisible}
                    verifyCode={code}
                />
            </section>
            <p className="verify-note">
                This confirms the certificate was created and saved on Certify. Certify does not verify who
                issued it or whether its details are true.
            </p>
        </main>
    );
}

export default VerifyPage;