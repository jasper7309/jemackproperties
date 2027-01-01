import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, seo } from "@/components/site/PageShell";
import { posts } from "@/data/posts";
import { pageCopy } from "@/data/pages";

export const Route = createFileRoute("/blog")({
  head: () => seo("Property Insights & Guides | Jemack", pageCopy.blog.intro),
  component: Blog,
});

function Blog() {
  return (
    <PageShell {...pageCopy.blog}>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            to="/blog/$slug"
            params={{ slug: p.slug }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
              <img
                src={p.image}
                alt={p.imageAlt}
                width={1024}
                height={768}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <article className="flex flex-1 flex-col p-6">
              {p.date && (
                <time dateTime={p.date} className="text-xs font-medium text-muted-foreground">
                  {new Date(`${p.date}T00:00:00Z`).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              )}
              <h2 className="mt-2 text-xl font-bold text-primary group-hover:text-highlight transition-colors">
                {p.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {p.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-accent-text">
                Read guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </article>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
