import { Link } from "wouter";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog-posts";

interface RelatedPostsProps {
  slugs: string[];
  title?: string;
}

export function RelatedPosts({ slugs, title = "Related Guides from the Blog" }: RelatedPostsProps) {
  const posts = slugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (posts.length === 0) return null;

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <Link
            href="/blog"
            className="flex items-center gap-1.5 text-sm font-medium text-[#E1306C] hover:underline"
          >
            All guides <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => {
            const date = new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });
            return (
              <article
                key={post.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all flex flex-col"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[16/9] overflow-hidden bg-slate-100"
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-[#E1306C] mb-2 w-fit px-2.5 py-0.5 rounded-full bg-[#E1306C]/10">
                    {post.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-3 leading-snug flex-1">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#E1306C] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-auto pt-3 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      {date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
