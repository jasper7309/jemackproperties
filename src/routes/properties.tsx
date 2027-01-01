import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import {
  ArrowUpDown,
  Building2,
  Landmark,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useState } from "react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { seo } from "@/components/site/PageShell";
import {
  publishedProperties,
  publishedTypes,
  propertyStates,
  propertyStatuses,
  statusLabels,
  type Property,
} from "@/data/properties";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  type: fallback(z.string(), "").default(""),
  state: fallback(z.string(), "").default(""),
  status: fallback(z.string(), "").default(""),
  listing: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "featured").default("featured"),
  view: fallback(z.string(), "grid").default("grid"),
});

export const Route = createFileRoute("/properties")({
  validateSearch: zodValidator(searchSchema),
  head: () =>
    seo(
      "Properties | Jemack Properties",
      "Browse Jemack's own estate development and partner-listed land and homes across Nigeria.",
    ),
  component: Properties,
});

function matchesCategory(p: Property, category: string): boolean {
  if (!category) return true;
  if (category === "residential") {
    return p.type === "house" || p.type === "duplex" || p.type === "bungalow" || p.type === "flat";
  }
  if (category === "commercial") {
    const text = [p.description, ...(p.sizes ?? [])].join(" ").toLowerCase();
    return text.includes("commercial") || p.slug === "oliveness-garden-estate";
  }
  return true;
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter: ${label}`}
        className="grid h-4 w-4 place-items-center rounded-full bg-white/20 transition hover:bg-white/40"
      >
        <X className="h-2.5 w-2.5" />
      </button>
    </span>
  );
}

const PAGE_SIZE = 8;

function Properties() {
  const s = Route.useSearch();
  const navigate = useNavigate({ from: "/properties" });
  const set = (patch: Partial<typeof s>) => {
    setVisibleCount(PAGE_SIZE);
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });
  };

  const [moreOpen, setMoreOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const q = s.q.trim().toLowerCase();

  const filtered = publishedProperties.filter(
    (p) =>
      (!s.type || p.type === s.type) &&
      (!s.state || p.state === s.state) &&
      (!s.status || p.status === s.status) &&
      (!s.listing || p.listingType === s.listing) &&
      matchesCategory(p, s.category) &&
      (!q ||
        [p.title, p.location, p.state, p.developer, p.description]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );

  const results = [...filtered].sort((a, b) => {
    if (s.sort === "title") return a.title.localeCompare(b.title);
    if (s.sort === "location")
      return a.state.localeCompare(b.state) || a.title.localeCompare(b.title);
    // Default "featured": Jemack's own estate first, then partner listings in original order
    if (a.listingType !== b.listingType) return a.listingType === "own" ? -1 : 1;
    return 0;
  });

  const displayed = results.slice(0, visibleCount);
  const hasMore = results.length > visibleCount;
  const view = s.view === "list" ? "list" : "grid";

  const clearAll = () => {
    setVisibleCount(PAGE_SIZE);
    navigate({
      search: {
        q: "",
        type: "",
        state: "",
        status: "",
        listing: "",
        category: "",
        sort: s.sort,
        view: s.view,
      },
      replace: true,
    });
  };

  const hasFilters = !!(s.q || s.type || s.state || s.status || s.listing || s.category);

  const activeChips: { label: string; clear: () => void }[] = [];
  if (s.q) activeChips.push({ label: `"${s.q}"`, clear: () => set({ q: "" }) });
  if (s.listing === "own")
    activeChips.push({ label: "Jemack Estate", clear: () => set({ listing: "" }) });
  if (s.listing === "advertised")
    activeChips.push({ label: "Partner Properties", clear: () => set({ listing: "" }) });
  if (s.category) {
    activeChips.push({
      label: s.category.charAt(0).toUpperCase() + s.category.slice(1),
      clear: () => set({ category: "" }),
    });
  }
  if (s.type) {
    activeChips.push({
      label: s.type.charAt(0).toUpperCase() + s.type.slice(1),
      clear: () => set({ type: "" }),
    });
  }
  if (s.state) activeChips.push({ label: s.state, clear: () => set({ state: "" }) });
  if (s.status) {
    activeChips.push({
      label: statusLabels[s.status as keyof typeof statusLabels] ?? s.status,
      clear: () => set({ status: "" }),
    });
  }

  const quickTabs = [
    {
      label: "All Properties",
      active: !s.listing && !s.category && !s.type,
      onClick: () => set({ listing: "", category: "", type: "" }),
    },
    {
      label: "Jemack Estate",
      active: s.listing === "own",
      onClick: () => set({ listing: s.listing === "own" ? "" : "own", category: "", type: "" }),
    },
    {
      label: "Partner Properties",
      active: s.listing === "advertised",
      onClick: () =>
        set({ listing: s.listing === "advertised" ? "" : "advertised", category: "", type: "" }),
    },
    {
      label: "Residential",
      active: s.category === "residential",
      onClick: () => set({ category: s.category === "residential" ? "" : "residential", type: "" }),
    },
    {
      label: "Commercial",
      active: s.category === "commercial",
      onClick: () => set({ category: s.category === "commercial" ? "" : "commercial", type: "" }),
    },
    {
      label: "Land",
      active: s.type === "land" && !s.category,
      onClick: () => set({ type: s.type === "land" ? "" : "land", category: "" }),
    },
  ];

  return (
    <main className="bg-surface/40 pb-16 pt-28 md:pt-32 xl:pb-24">
      <section className="site-container">
        {/* ── Page introduction ── */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-accent-text">Property Marketplace</p>
            <h1 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">Properties</h1>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
              Explore Jemack&apos;s flagship estate development alongside verified land, homes and
              apartments marketed for partner developers across Nigeria.
            </p>
          </div>
          <Link
            to="/our-estate"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-primary bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-white"
          >
            <Landmark className="h-4 w-4 text-accent-text" />
            Visit Our Estate Page
          </Link>
        </div>

        {/* ── Category navigation tabs ── */}
        <div
          className="mb-5 flex gap-2 overflow-x-auto pb-1"
          role="group"
          aria-label="Property categories"
          style={{ scrollbarWidth: "none" }}
        >
          {quickTabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              aria-pressed={tab.active}
              onClick={tab.onClick}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                tab.active
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-primary hover:border-primary/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Filter toolbar ── */}
        <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              value={s.q}
              onChange={(e) => set({ q: e.target.value })}
              placeholder="Search by property name, location, state or developer…"
              aria-label="Search properties"
              className="w-full rounded-xl border border-border bg-surface py-3 pl-10 pr-4 text-sm text-primary placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <select
              aria-label="Listing category"
              value={s.listing}
              onChange={(e) => set({ listing: e.target.value })}
              className="rounded-xl border border-border bg-surface px-3 py-3 text-sm text-primary focus:border-primary focus:outline-none"
            >
              <option value="">All listings</option>
              <option value="own">Jemack Estate</option>
              <option value="advertised">Partner Properties</option>
            </select>

            <select
              aria-label="Property type"
              value={s.type}
              onChange={(e) => set({ type: e.target.value })}
              className="rounded-xl border border-border bg-surface px-3 py-3 text-sm capitalize text-primary focus:border-primary focus:outline-none"
            >
              <option value="">All types</option>
              {publishedTypes.map((t) => (
                <option key={t} value={t} className="capitalize">
                  {t}
                </option>
              ))}
            </select>

            <select
              aria-label="State"
              value={s.state}
              onChange={(e) => set({ state: e.target.value })}
              className="rounded-xl border border-border bg-surface px-3 py-3 text-sm text-primary focus:border-primary focus:outline-none"
            >
              <option value="">All states</option>
              {propertyStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 py-3 text-sm font-medium text-primary transition hover:border-primary sm:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {moreOpen ? "Less" : "More"}
            </button>

            <select
              aria-label="Availability status"
              value={s.status}
              onChange={(e) => set({ status: e.target.value })}
              className={`rounded-xl border border-border bg-surface px-3 py-3 text-sm text-primary focus:border-primary focus:outline-none ${
                moreOpen ? "col-span-2 sm:col-span-1" : "hidden sm:block"
              }`}
            >
              <option value="">Any availability</option>
              {propertyStatuses.map((st) => (
                <option key={st} value={st}>
                  {statusLabels[st]}
                </option>
              ))}
            </select>

            {hasFilters ? (
              <button
                type="button"
                onClick={clearAll}
                className={`flex items-center justify-center gap-1.5 rounded-xl border border-highlight px-3 py-3 text-sm font-semibold text-highlight transition hover:bg-highlight hover:text-white ${
                  moreOpen ? "col-span-2 sm:col-span-1" : "hidden sm:flex"
                }`}
              >
                <X className="h-3.5 w-3.5" />
                Clear filters
              </button>
            ) : (
              <div className="hidden items-center justify-center gap-1.5 rounded-xl border border-border/60 bg-surface/50 px-3 py-3 text-xs text-muted-foreground sm:flex">
                <Building2 className="h-3.5 w-3.5 shrink-0" />
                <span>{publishedProperties.length} total listings</span>
              </div>
            )}
          </div>
        </div>

        {/* ── Active filter chips ── */}
        {activeChips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Active:</span>
            {activeChips.map((c) => (
              <FilterChip key={c.label} label={c.label} onRemove={c.clear} />
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-highlight underline-offset-2 hover:underline sm:hidden"
            >
              Clear all
            </button>
          </div>
        )}

        {/* ── Results toolbar + sorting + view toggle ── */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
            Showing <span className="font-bold text-primary">{displayed.length}</span> of{" "}
            <span className="font-bold text-primary">{results.length}</span>{" "}
            {results.length === 1 ? "property" : "properties"}
          </p>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-1.5">
              <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <select
                aria-label="Sort properties"
                value={s.sort}
                onChange={(e) => set({ sort: e.target.value })}
                className="bg-transparent text-xs font-semibold text-primary focus:outline-none sm:text-sm"
              >
                <option value="featured">Featured</option>
                <option value="title">Name (A–Z)</option>
                <option value="location">State (A–Z)</option>
              </select>
            </div>

            <div className="flex overflow-hidden rounded-xl border border-border bg-white">
              {(["grid", "list"] as const).map((v) => {
                const Icon = v === "grid" ? LayoutGrid : List;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => set({ view: v })}
                    aria-label={`${v} view`}
                    aria-pressed={view === v}
                    className={`grid h-9 w-9 place-items-center transition ${
                      view === v
                        ? "bg-primary text-white"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Listings grid / list ── */}
        {displayed.length > 0 ? (
          <>
            <div
              className={`mt-5 ${
                view === "grid"
                  ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "flex flex-col gap-4"
              }`}
            >
              {displayed.map((p) => (
                <PropertyCard key={p.slug} property={p} layout={view} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rounded-full border border-primary bg-white px-8 py-3 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
                >
                  Load more properties ({results.length - displayed.length} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-border bg-white p-12 text-center">
            <Search className="h-10 w-10 text-muted-foreground/40" />
            <p className="mt-4 text-base font-bold text-primary">No properties found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your search or clearing some filters.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
