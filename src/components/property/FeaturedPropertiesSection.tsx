import { useRef, useState, type UIEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Gem } from "lucide-react";
import { type Property } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

export function FeaturedPropertiesSection({
  properties,
  total,
}: {
  properties: Property[];
  total: number;
}) {
  const viewLabel = total > 4 ? `View all ${total} properties` : "View all properties";
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const idx = Math.round(el.scrollLeft / el.offsetWidth);
    setActive(idx);
  };

  const scrollTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.offsetWidth, behavior: "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") scrollTo(Math.min(active + 1, properties.length - 1));
    if (e.key === "ArrowLeft") scrollTo(Math.max(active - 1, 0));
  };

  return (
    <section className="bg-surface py-14 md:py-20 xl:py-24">
      <div className="site-container">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-text">
              <Gem className="h-3 w-3 shrink-0" aria-hidden="true" />
              Curated Selection
            </span>
            <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm text-muted-foreground">
              Explore Jemack&apos;s own estate development alongside verified properties marketed
              for partner developers.
            </p>
          </div>
          <Link
            to="/properties"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white sm:inline-flex"
          >
            {viewLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile carousel */}
        <div className="mt-8 sm:hidden">
          <div
            ref={trackRef}
            role="region"
            aria-label="Featured properties carousel"
            tabIndex={0}
            onScroll={onScroll}
            onKeyDown={onKeyDown}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 outline-none"
            style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
          >
            {properties.map((p, i) => (
              <div
                key={p.slug}
                className="w-[86vw] min-w-[86vw] shrink-0 snap-start"
                aria-label={`Property ${i + 1} of ${properties.length}: ${p.title}`}
              >
                <PropertyCard property={p} />
              </div>
            ))}
          </div>

          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Carousel page"
          >
            {properties.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to property ${i + 1}`}
                onClick={() => scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-primary" : "w-2 bg-primary/25 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <Link
            to="/properties"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
          >
            {viewLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tablet / Desktop grid */}
        <div className="mt-8 hidden grid-cols-2 gap-5 sm:grid lg:grid-cols-4">
          {properties.map((p) => (
            <PropertyCard key={p.slug} property={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
