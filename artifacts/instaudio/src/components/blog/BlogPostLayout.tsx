import { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArticleJsonLd } from "./ArticleJsonLd";
import { BlogPostMeta, getRelatedPosts } from "@/lib/blog-posts";

interface BlogPostLayoutProps {
  post: BlogPostMeta;
  children: ReactNode;
}

export function BlogPostLayout({ post, children }: BlogPostLayoutProps) {
  const related = getRelatedPosts(post.slug, 3);
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Layout title={post.metaTitle} description={post.metaDescription} appendBrandSuffix={false}>
      <ArticleJsonLd
        slug={post.slug}
        title={post.title}
        description={post.metaDescription}
        datePublished={post.date}
        image={post.image}
      />

      <article className="bg-white">
        <header className="bg-slate-50 border-b border-slate-200">
          <div className="container mx-auto px-4 max-w-3xl py-16">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-slate-500">
                <li>
                  <Link href="/" className="hover:text-slate-900 transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-slate-900 transition-colors">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-slate-700 font-medium truncate max-w-[220px]" aria-current="page">
                  {post.title}
                </li>
              </ol>
            </nav>

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-[#E1306C] mb-5">
              {post.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4" />
                <time dateTime={post.date}>{formattedDate}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 max-w-3xl -mt-8 mb-4">
          <img
            src={post.image}
            alt={post.imageAlt}
            loading="lazy"
            className="w-full aspect-[16/9] object-cover rounded-2xl border border-slate-200 shadow-sm"
          />
        </div>

        <div className="container mx-auto px-4 max-w-3xl py-14">
          <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-[#E1306C] prose-a:no-underline hover:prose-a:underline">
            {children}
          </div>

          <div className="mt-14 p-8 rounded-2xl bg-slate-900 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to try it yourself?</h2>
            <p className="text-slate-400 mb-6 max-w-xl mx-auto">
              Paste any public Instagram Reel, Post, or Story link and get your MP3 in seconds — free, no sign-up required.
            </p>
            <Button asChild size="lg" className="h-12 px-8 bg-ig-gradient hover:opacity-90 text-white rounded-xl font-bold">
              <Link href="/">
                Download Instagram Audio <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="bg-slate-50 border-t border-slate-200 py-16">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 id="related-heading" className="text-2xl font-bold text-slate-900 mb-8">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="block bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-slate-300 transition-all"
                  >
                    <span className="text-xs font-semibold text-[#E1306C]">{item.category}</span>
                    <h3 className="font-bold text-slate-900 mt-2 mb-2 leading-snug">{item.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-3">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </Layout>
  );
}
