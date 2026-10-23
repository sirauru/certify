import PagePlaceholder from "../components/PagePlaceholder";
import usePageMeta from "../hooks/usePageMeta";

function NotFoundPage() {
    usePageMeta({
        title: "Page not found | Certify",
        description: "This page does not exist.",
        noindex: true
    });

    return <PagePlaceholder title="Page not found">This page does not exist.</PagePlaceholder>;
}

export default NotFoundPage;