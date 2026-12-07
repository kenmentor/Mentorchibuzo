import { useEffect } from "react";

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

// Per-page SEO: title, description, Open Graph / Twitter cards, canonical,
// and BlogPosting structured data so posts are eligible for rich results.
export const useSeo = ({ title, description, path, image, date, tags }) => {
  useEffect(() => {
    const origin = window.location.origin;
    const url = `${origin}${path}`;
    const absImage = image ? `${origin}${image}` : `${origin}/images/hero-portrait.png`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:type", "article");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", absImage);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absImage);
    upsertLink("canonical", url);

    const old = document.head.querySelector('script[data-seo="post"]');
    if (old) old.remove();
    if (date) {
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.setAttribute("data-seo", "post");
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        image: absImage,
        datePublished: date,
        author: { "@type": "Person", name: "Mentor Chibuzo" },
        keywords: (tags || []).join(", "),
      });
      document.head.appendChild(ld);
    }
  }, [title, description, path, image, date, tags]);
};
