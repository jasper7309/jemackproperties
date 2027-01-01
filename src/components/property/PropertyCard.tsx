import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, FileCheck2, Home, Landmark, MapPin, Ruler } from "lucide-react";
import { statusLabels, type Property } from "@/data/properties";

const badgeCls: Record<Property["status"], string> = {
  "pre-launch": "bg-highlight text-white",
  available: "bg-status-available text-white",
  "sold-out": "bg-status-sold text-white",
  "coming-soon": "bg-primary/85 text-white",
  enquire: "bg-primary text-white",
};

function Placeholder({ type }: { type: Property["type"] }) {
  const Icon = type === "flat" ? Building2 : type === "land" ? Landmark : Home;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface">
      <Icon className="h-8 w-8 text-muted-foreground/40" aria-hidden="true" />
      <span className="text-[11px] font-medium text-muted-foreground/60">Photos on request</span>
    </div>
  );
}

function sizeDisplay(p: Property): string {
  if (!p.sizes || p.sizes.length === 0) return p.size;
  const first = p.sizes[0] ?? p.size;
  if (p.sizes.length === 1) return first;
  return `${first} +${p.sizes.length - 1}`;
}

function GridCard({ p }: { p: Property }) {
  const isOwn = p.listingType === "own";
  const linkProps = isOwn
    ? { to: "/our-estate" as const }
    : { to: "/properties/$slug" as const, params: { slug: p.slug } };

  return (
    <Link
      {...linkProps}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
    >
      {/* Image — 4:3 */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        {p.image ? (
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            width={600}
            height={450}
            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <Placeholder type={p.type} />
        )}

        {/* Top badges */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${badgeCls[p.status]}`}
          >
            {statusLabels[p.status]}
          </span>
          <span
            className={
              isOwn
                ? "inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary shadow-sm"
                : "inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary shadow-sm backdrop-blur-sm"
            }
          >
            {isOwn ? "Jemack Estate" : "Partner Listing"}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-accent-text">
            {p.type}
          </p>
          <p className="truncate text-[11px] font-medium text-muted-foreground">
            {isOwn ? "Jemack Properties" : p.developer}
          </p>
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-primary sm:text-[15px]">
          {p.title}
        </h3>

        <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
          <span className="line-clamp-2">{p.location}</span>
        </p>

        {/* Specs */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border pt-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Ruler className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
            {sizeDisplay(p)}
          </span>
          {p.titleStatus && (
            <span className="inline-flex items-center gap-1">
              <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
              <span className="line-clamp-1">{p.titleStatus}</span>
            </span>
          )}
        </div>

        {/* Footer CTA */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xs font-bold text-primary group-hover:text-highlight transition-colors">
            View property
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary transition group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function ListCard({ p }: { p: Property }) {
  const isOwn = p.listingType === "own";
  const linkProps = isOwn
    ? { to: "/our-estate" as const }
    : { to: "/properties/$slug" as const, params: { slug: p.slug } };

  return (
    <Link
      {...linkProps}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:border-primary/40 hover:shadow-soft sm:flex-row focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface sm:aspect-auto sm:w-56 md:w-64">
        {p.image ? (
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            width={400}
            height={300}
            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <Placeholder type={p.type} />
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeCls[p.status]}`}
          >
            {statusLabels[p.status]}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent-text">
                {p.type}
              </span>
              <span
                className={
                  isOwn
                    ? "rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-text"
                    : "rounded-full bg-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary"
                }
              >
                {isOwn ? "Jemack Estate" : "Partner Listing"}
              </span>
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              {isOwn ? "Jemack Properties" : p.developer}
            </span>
          </div>

          <h3 className="mt-1.5 text-base font-bold leading-snug text-primary sm:text-lg">
            {p.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {p.description}
          </p>
          <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
            <span className="line-clamp-1">{p.location}</span>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Ruler className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
              {sizeDisplay(p)}
            </span>
            {p.titleStatus && (
              <span className="inline-flex items-center gap-1">
                <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
                <span className="line-clamp-1">{p.titleStatus}</span>
              </span>
            )}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-primary group-hover:text-highlight transition-colors">
            View property
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function PropertyCard({
  property: p,
  layout = "grid",
}: {
  property: Property;
  layout?: "grid" | "list";
}) {
  return layout === "list" ? <ListCard p={p} /> : <GridCard p={p} />;
}
