import { useEffect } from "react";
import { Link } from "wouter";
import { CalendarDays, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { blogPosts } from "@/lib/blog-posts";

const SITE_URL = "https://getreelaudio.com";

export default function Blog() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Get Reel Audio Blog — Instagram Audio Guides",
      "description": "Practical guides on downloading Instagram audio, extracting Reels audio to MP3, audio formats, copyright basics, and tools for creators.",
      "url": `${SITE_URL}/blog`,
      "numberOfItems": blogPosts.length,
      "itemListElement": [...blogPosts].reverse().map((post, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": post.title,
        "url": `${SITE_URL}/blog/${post.slug}`,
        "item": {
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.excerpt,
          "datePublished": post.date,
          "url": `${SITE_URL}/blog/${post.slug}`,
          "publisher": { "@type": "Organization", "name": "Get Reel Audio", "url": SITE_URL },
        },
      })),
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "blog-schema";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.getElementById("blog-schema")?.remove(); };
  }, []);

  return (
    <Layout
      title="Instagram Audio Tips & Guides"
      description="Guides and tutorials on downloading Instagram audio, Reels, Stories, MP3 conversion, and new Instagram features."
    >
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl py-20 text-center">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-6 text-sm font-semibold text-[#E1306C]">
            Get Reel Audio Blog
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Guides &amp; Tips for Instagram Audio
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Practical, plain-English guides on downloading, identifying, and responsibly reusing
            audio from Instagram Reels, Posts, and Stories.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts
            .slice()
            .reverse()
            .map((post) => {
              const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });
              return (
                <article
                  key={post.slug}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all flex flex-col"
                >
                  <Link href={`/blog/${post.slug}`} className="block aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="p-7 flex flex-col flex-1">
                    <span className="text-xs font-semibold text-[#E1306C] mb-3 w-fit px-3 py-1 rounded-full bg-[#E1306C]/10">
                      {post.category}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                      <Link href={`/blog/${post.slug}`} className="hover:text-[#E1306C] transition-colors">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-slate-500 text-sm mb-5 flex-1">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="w-3.5 h-3.5" />
                        <time dateTime={post.date}>{formattedDate}</time>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
        </div>
      </div>
    </Layout>
  );
}

