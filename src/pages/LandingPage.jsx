import { Link } from "react-router";
import { ArrowRight, BadgeCheck } from "lucide-react";
import LandingDemo from "../components/LandingDemo";
import { MAX_PAGES } from "../data/pages";
import useAuth from "../hooks/useAuth";
import "./LandingPage.css";

const STEPS = [
    {
        title: "Choose a template",
        text: "Five designs: academic excellence, course completion, employee of the month, workshop participation, and outstanding achievement. Each brings its own type, border, and colors, and the colors are yours to change."
    },
    {
        title: "Make it yours",
        text: "Type your text, upload a logo, and add up to three signers with an uploaded or hand-drawn signature. Open the layout editor to drag, resize, and layer anything, or add text, images, shapes, and decorative badges."
    },
    {
        title: "Download or share",
        text: "Download a PDF sized for A4 landscape, or every page in one file. Signed-in users can save the project and copy a link to any certificate."
    }
];

const FEATURES = [
    { term: "Templates", text: "Five, with live color and font changes." },
    { term: "Editing", text: "Drag, resize, layer, undo and redo, snap to a grid. Add text, images, shapes, and badges." },
    { term: "Signatures", text: "Upload an image, or draw one with a mouse, finger, or stylus." },
    { term: "Many recipients", text: `Duplicate a certificate for each person and download them all in one PDF. Up to ${MAX_PAGES} pages per project.` },
    { term: "PDF", text: "A4 landscape in three quality levels, as sharp PNG or a smaller JPEG." },
    { term: "Accounts", text: "Sign in with email or Google. Projects save automatically and reopen from My Certificates." },
    { term: "Devices", text: "Works on desktop, tablet, and phone." }
];

const FAQ = [
    {
        question: "Is Certify free?",
        answer: "Yes. There is no charge to design, save, or download certificates."
    },
    {
        question: "Do I need an account?",
        answer: "Not to design a certificate or download a PDF. You need one to save projects and to get a verification link and QR code that work."
    },
    {
        question: "Does Certify email certificates to recipients?",
        answer: "No. Download the PDF or copy the certificate's link, and send it yourself."
    },
    {
        question: "Who can see my certificates?",
        answer: "Only you, in your account. Anyone with a certificate's verification link can see that one certificate and nothing else."
    },
    {
        question: "What happens if I delete a certificate?",
        answer: "Its link and QR code stop working, and the page says the certificate was not found."
    },
    {
        question: "Can I print them?",
        answer: "Yes. PDFs are A4 landscape. Choose Print quality in Settings for the sharpest result; larger files take longer to create."
    },
    {
        question: "Which images can I upload?",
        answer: "PNG, JPG, or WebP up to 10 MB. They are shrunk before saving to keep everything fast."
    }
];

function LandingPage() {
    const { user } = useAuth();

    const steps = STEPS.map((step) => (
        <li key={step.title}>
            <div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
            </div>
        </li>
    ));

    const features = FEATURES.map((feature) => (
        <div key={feature.term} className="feature-row">
            <dt>{feature.term}</dt>
            <dd>{feature.text}</dd>
        </div>
    ));

    const questions = FAQ.map((item) => (
        <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
        </details>
    ));

    return (
        <div className="landing">
            <main>
                <section className="hero" aria-labelledby="hero-title">
                    <div>
                        <h1 id="hero-title" className="hero-title">
                            Free online certificate generator
                            <span className="hero-title-sub">with QR codes anyone can check</span>
                        </h1>
                        <p className="hero-text">
                            Pick a template, change anything on the page, and download a print-ready PDF. Save it to
                            your account and every certificate gets a QR code that opens a public page confirming it
                            exists.
                        </p>
                        <div className="hero-actions">
                            <Link className="landing-button" to="/editor">
                                <span>Open the editor</span>
                                <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                            <a className="landing-link" href="#verify">How verification works</a>
                        </div>
                        <p className="hero-note">No account needed to design and download a PDF.</p>
                    </div>
                    <LandingDemo />
                </section>

                <section id="how" className="section" aria-labelledby="how-title">
                    <h2 id="how-title" className="section-title">How to make a certificate online</h2>
                    <div className="section-body">
                        <ol className="steps">{steps}</ol>
                    </div>
                </section>

                <section id="verify" className="section" aria-labelledby="verify-title">
                    <h2 id="verify-title" className="section-title">Every saved certificate gets a link and a QR code</h2>
                    <div className="section-body">
                        <p className="prose">
                            The QR code on the page opens a public address ending in a random 16-character code. That
                            page shows the certificate, the recipient, and the date it was issued, and nothing else.
                            Codes can't be guessed, and there is no public list of them.
                        </p>
                        <p className="prose">
                            The page always shows the saved version, so editing a certificate after it was printed
                            changes what its link shows. Deleting the project makes the link stop working.
                        </p>
                        <figure className="verify-mock">
                            <div className="verify-mock-card">
                                <div className="verify-mock-banner">
                                    <BadgeCheck size={26} aria-hidden="true" />
                                    <div>
                                        <p className="verify-mock-title">Certificate verified</p>
                                        <p className="verify-mock-meta">Issued to Jane Doe · 21 October 2026</p>
                                    </div>
                                </div>
                                <p className="verify-mock-url">…/verify/a1b2c3d4e5f6a7b8</p>
                            </div>
                            <figcaption>An example of the page a QR code opens.</figcaption>
                        </figure>
                    </div>
                </section>

                <section id="features" className="section" aria-labelledby="features-title">
                    <h2 id="features-title" className="section-title">What's in it</h2>
                    <div className="section-body">
                        <dl className="features">{features}</dl>
                    </div>
                </section>

                <section id="faq" className="section" aria-labelledby="faq-title">
                    <h2 id="faq-title" className="section-title">Questions</h2>
                    <div className="section-body faq">{questions}</div>
                </section>

                <section className="cta-panel" aria-labelledby="cta-title">
                    <h2 id="cta-title" className="cta-title">Make your first certificate.</h2>
                    <div className="cta-actions">
                        <Link className="landing-button landing-button--mint" to="/editor">
                            <span>Open the editor</span>
                            <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                        {user ? (
                            <Link className="cta-link" to="/certificates">My certificates</Link>
                        ) : (
                            <Link className="cta-link" to="/signup">Create an account</Link>
                        )}
                    </div>
                </section>
            </main>

            <footer className="landing-footer">
                <p>© {new Date().getFullYear()} Certify</p>
                <nav aria-label="Footer">
                    <Link to="/editor">Editor</Link>
                    {user ? (
                        <Link to="/certificates">My certificates</Link>
                    ) : (
                        <>
                            <Link to="/login">Log in</Link>
                            <Link to="/signup">Sign up</Link>
                        </>
                    )}
                </nav>
            </footer>
        </div>
    );
}

export default LandingPage;