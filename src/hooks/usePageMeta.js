import { useEffect } from "react";
import { useLocation } from "react-router";

const BASE_URL = (import.meta.env.VITE_PUBLIC_SITE_URL || window.location.origin).replace(/\/+$/, "");

const defaults = {
    title: document.title,
    description: document.head.querySelector('meta[name="description"]')?.getAttribute("content") || "",
    canonical: document.head.querySelector('link[rel="canonical"]')?.getAttribute("href") || ""
};

/*  
 * DOCU: Returns a head tag matching the selector, creating it when missing.  
 * @param {string} selector - CSS selector for the tag  
 * @param {string} tagName - Tag to create when none matches  
 * @param {object} attributes - Attributes set on a new tag  
 * @returns {Element} - The head tag  
 *  
 */
function ensureTag(selector, tagName, attributes) {
    let tag = document.head.querySelector(selector);

    if (!tag) {
        tag = document.createElement(tagName);
        Object.entries(attributes).forEach(([name, value]) => tag.setAttribute(name, value));
        document.head.appendChild(tag);
    }

    return tag;
}

/*  
 * DOCU: Sets the page title, description, canonical address, and robots rule while the page is shown.  
 * Defaults from index.html return when the page unmounts.  
 * @param {{title: string, description?: string, noindex?: boolean}} meta - Page values; noindex asks search engines to skip the page  
 *  
 */
function usePageMeta({ title, description, noindex = false }) {
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = title;
        ensureTag('meta[name="description"]', "meta", { name: "description" })
            .setAttribute("content", description || defaults.description);
        ensureTag('link[rel="canonical"]', "link", { rel: "canonical" })
            .setAttribute("href", `${BASE_URL}${pathname}`);

        const robots = document.head.querySelector('meta[name="robots"]');

        if (noindex) {
            ensureTag('meta[name="robots"]', "meta", { name: "robots" })
                .setAttribute("content", "noindex, nofollow");
        } else if (robots) {
            robots.remove();
        }

        return () => {
            document.title = defaults.title;
            document.head.querySelector('meta[name="description"]')?.setAttribute("content", defaults.description);
            document.head.querySelector('link[rel="canonical"]')?.setAttribute("href", defaults.canonical);
            document.head.querySelector('meta[name="robots"]')?.remove();
        };
    }, [title, description, noindex, pathname]);
}

export default usePageMeta;