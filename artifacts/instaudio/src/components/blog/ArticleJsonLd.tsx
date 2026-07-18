import { useEffect } from "react";

const SITE_URL = "https://getreelaudio.com";

interface ArticleJsonLdProps {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  image?: string;
}

/**
 * Injects/updates a per-page Article JSON-LD script so each blog post carries
 * its own structured data. Cleans up on unmount so SPA navigation between
 * posts never leaves stale schema behind.
 */
export function ArticleJsonLd({ slug, title, description, datePublished, image }: ArticleJsonLdProps) {
  useEffect(() => {
    // Article schema
    const articleScript = document.createElement("script");
    articleScript.type = "application/ld+json";
    articleScript.id = "article-jsonld";
    articleScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      datePublished,
      dateModified: datePublished,
      ...(image ? { image } : {}),
      url: `${SITE_URL}/blog/${slug}`,
      author: {
        "@type": "Organization",
        name: "GetReelAudio",
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: "GetReelAudio",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-192.png` },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${SITE_URL}/blog/${slug}`,
      },
    });
    document.head.appendChild(articleScript);

    // Breadcrumb schema
    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.id = "breadcrumb-jsonld";
    breadcrumbScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: `${SITE_URL}/blog/${slug}`,
        },
      ],
    });
    document.head.appendChild(breadcrumbScript);

    return () => {
      articleScript.remove();
      breadcrumbScript.remove();
    };
  }, [slug, title, description, datePublished]);

  return null;
}
