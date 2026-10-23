import LegalLayout from "../components/LegalLayout";
import usePageMeta from "../hooks/usePageMeta";
import { CONTACT_EMAIL, GOVERNING_LAW, OPERATOR_NAME } from "../data/site";

function TermsPage() {
    usePageMeta({
        title: "Terms of Service | Certify",
        description: "The rules for using Certify, including what you may create and what certificate pages do and do not confirm."
    });

    return (
        <LegalLayout title="Terms of Service">
            <p>
                By using Certify, you agree to these terms. Certify is a free online certificate generator run by{" "}
                {OPERATOR_NAME}. If you don't agree, please don't use it.
            </p>

            <h2>The service</h2>
            <p>
                Certify lets you design certificates, download them as PDFs, save them to an account, and share a
                link or QR code for each one. It is provided free of charge. We may change it, limit it, or stop it at
                any time.
            </p>

            <h2>Your account</h2>
            <p>
                Give accurate information and keep your sign-in details private. You are responsible for what happens
                under your account. Tell us if you think someone else has gained access to it.
            </p>

            <h2>Your content</h2>
            <p>
                You keep ownership of everything you create. You give us permission to store it, process it, and show
                it to people you share links with, solely to run the service. You confirm that you have the right to use
                the names, logos, images, and other material you add, and that you have permission to use other
                people's names and details on certificates.
            </p>

            <h2>What you must not do</h2>
            <ul>
                <li>
                    Create certificates, diplomas, licenses, or credentials that falsely claim to come from a school,
                    company, government, or other organization, or that are meant to deceive someone.
                </li>
                <li>Impersonate a person or organization, or misuse someone's name, signature, or logo.</li>
                <li>Upload unlawful, hateful, or infringing material.</li>
                <li>
                    Interfere with the service, scrape it, create accounts in bulk, or try to reach other people's data.
                </li>
            </ul>
            <p>
                We may remove content or suspend accounts that break these rules or put others at risk.
            </p>

            <h2>What certificate pages confirm</h2>
            <p>
                A Certify certificate page confirms only that a certificate with that code was created and saved on
                Certify. Certify does not verify who made it, whether they are authorized to issue it, or whether its
                details are true. Do not treat a Certify page as proof of a qualification. If it matters, check with
                the issuer directly.
            </p>

            <h2>Other services</h2>
            <p>
                Certify relies on other providers for hosting, storage, and sign-in. Their terms and availability are
                outside our control.
            </p>

            <h2>No warranty</h2>
            <p>
                Certify is provided "as is" and "as available," without promises that it will be uninterrupted, error
                free, or suitable for a particular purpose. Check every certificate carefully before you share or print
                it.
            </p>

            <h2>Limit of liability</h2>
            <p>
                To the fullest extent the law allows, {OPERATOR_NAME} is not liable for indirect or consequential
                losses, or for lost data, profits, or opportunities, arising from your use of Certify. Because Certify is
                free, any liability we do have is limited to a small amount, and nothing in these terms limits
                liability that cannot be limited by law.
            </p>

            <h2>Ending your use</h2>
            <p>
                You can stop using Certify at any time and delete your projects. You can ask us to delete your account
                by email. We may suspend or end access if you break these terms.
            </p>

            <h2>Changes</h2>
            <p>
                We may update these terms. The date at the top shows the latest version, and using Certify after a
                change means you accept it.
            </p>

            <h2>Governing law</h2>
            <p>These terms are governed by {GOVERNING_LAW}.</p>

            <h2>Contact</h2>
            <p>
                {OPERATOR_NAME} · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
        </LegalLayout>
    );
}

export default TermsPage;