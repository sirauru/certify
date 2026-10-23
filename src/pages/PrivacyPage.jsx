import LegalLayout from "../components/LegalLayout";
import usePageMeta from "../hooks/usePageMeta";
import { CONTACT_EMAIL, OPERATOR_NAME } from "../data/site";

function PrivacyPage() {
    usePageMeta({
        title: "Privacy Policy | Certify",
        description: "What information Certify collects, how it is used, who can see it, and how to ask for it to be deleted."
    });

    return (
        <LegalLayout title="Privacy Policy">
            <p>
                This policy explains what information Certify collects, how it is used, and the choices you have.
                Certify is a free online certificate generator run by {OPERATOR_NAME}. If anything here is unclear,
                write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>

            <h2>Information we collect</h2>
            <ul>
                <li>
                    <strong>Account details.</strong> Your name and email address, and a password if you sign up with
                    email. Passwords are stored in hashed form by our authentication provider, so we can't read them.
                    If you sign in with Google, we receive your name, email address, and profile picture address from
                    Google. We never see your Google password.
                </li>
                <li>
                    <strong>Certificate content.</strong> The text you enter (including recipient and signer names),
                    your layout, colors, and any images you upload or draw, such as logos and signatures. Recipient
                    names are other people's personal information, so use them only when you have the right to.
                </li>
                <li>
                    <strong>Technical data.</strong> Our hosting and database providers record routine request
                    information, such as IP address, browser type, and pages requested, to run and protect the
                    service.
                </li>
                <li>
                    <strong>Browser storage.</strong> Certify stores a sign-in session, your editor settings, and the
                    page to return to after signing in in your browser's own storage. At the time of writing, Certify
                    has no advertising or analytics trackers.
                </li>
            </ul>

            <h2>How we use it</h2>
            <p>
                To provide the service: signing you in, saving and reopening your certificates, showing certificate
                pages to people you share them with, keeping the service secure, and replying to you. We do not sell
                your information and we do not show ads.
            </p>

            <h2>Links and QR codes are public</h2>
            <p>
                Each saved certificate has a verification link and QR code. Anyone who has that link can view the
                certificate, including the recipient's name and everything printed on it. Images used on certificates
                are kept in a public storage area, so anyone who has an image's exact address can open it. Do not put
                anything on a certificate that you don't want others to see.
            </p>

            <h2>Services we rely on</h2>
            <ul>
                <li>Supabase, for accounts, the database, and file storage.</li>
                <li>Vercel, for hosting the website.</li>
                <li>Google, if you choose to sign in with Google.</li>
                <li>
                    Google Fonts. Our pages load typefaces from Google's servers, which means your browser sends a
                    request, including your IP address, to Google.
                </li>
            </ul>
            <p>
                These providers handle data under their own policies, and they may process data in countries other
                than yours.
            </p>

            <h2>How long we keep it</h2>
            <p>
                We keep your information while your account is active. You can delete any project from My Certificates.
                That removes its certificate records and makes its verification link stop working. Uploaded image files
                may stay in storage after a project is deleted. To have your account and all of its data deleted,
                email us and we will act on valid requests within a reasonable time.
            </p>

            <h2>Your choices</h2>
            <p>
                You can ask us to show you, correct, or delete the information we hold about you. Depending on where
                you live, laws such as the EU's GDPR or the Philippines' Data Privacy Act may give you further rights,
                and you may also complain to your local data protection authority.
            </p>

            <h2>Children</h2>
            <p>Certify is not meant for children under 13, and we do not knowingly collect their information.</p>

            <h2>Security</h2>
            <p>
                Traffic to Certify is encrypted, and saved certificates are protected so that only your account can
                open them for editing. No online service is perfectly secure, so we can't guarantee absolute security.
            </p>

            <h2>Changes to this policy</h2>
            <p>
                If we change this policy, we will update the date at the top of this page. If a change is significant,
                we will also try to tell you in the app.
            </p>

            <h2>Contact</h2>
            <p>
                {OPERATOR_NAME} · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
        </LegalLayout>
    );
}

export default PrivacyPage;