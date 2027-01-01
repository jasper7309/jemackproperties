import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Hammer,
  HardHat,
  HeartHandshake,
  Home,
  Landmark,
  MapPin,
  Ruler,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import estateImg from "@/assets/estate.webp";
import landImg from "@/assets/land.webp";
import terraceImg from "@/assets/terrace.webp";
import engineeringImg from "@/assets/engineering.webp";
import { estates } from "@/data/estates";
import {
  getFeaturedProperties,
  propertyStates,
  publishedProperties,
  publishedTypes,
} from "@/data/properties";
import { posts } from "@/data/posts";
import { site, whatsappLink } from "@/data/site";
import { about, clientNamesApproved } from "@/data/pages";
import { FeaturedPropertiesSection } from "@/components/property/FeaturedPropertiesSection";
import { ClientLogos } from "@/components/site/ClientLogos";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jemack Properties | Own Land in Asaba with C of O" },
      {
        name: "description",
        content:
          "Oliveness Garden Estate Asaba: 464m² plots with C of O, paved roads, drainage, street lights and security, plus partner properties across Nigeria.",
      },
      { property: "og:title", content: "Jemack Properties | Own Land in Asaba with C of O" },
      {
        property: "og:description",
        content:
          "464m² plots with C of O at Oliveness Garden Estate Asaba and verified partner properties across Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: hero }],
  }),
  component: Index,
});

const estate = estates[0];
const HERO_VIDEO =
  "https://res.cloudinary.com/dgxsyq2tf/video/upload/v1793711568/VID-20261020-WA0017_grwknw.mp4";

const valueIcons: Record<string, typeof Award> = {
  expertise: BadgeCheck,
  proven: Award,
  values: HeartHandshake,
  team: Users,
  safety: HardHat,
};

function HeroSection() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [state, setState] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/properties",
      search: {
        q: query.trim() || undefined,
        type: type || undefined,
        state: state || undefined,
      },
    });
  };

  return (
    <section className="relative flex min-h-[88svh] items-center justify-center overflow-hidden pt-24 pb-14">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
        <img
          src={hero}
          alt="Aerial view of a serviced residential estate in Asaba at sunset"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </video>

      <div className="absolute inset-0 bg-hero-overlay" />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(1,22,39,0.34)", pointerEvents: "none" }}
        aria-hidden="true"
      />

      <div className="site-container relative z-10 w-full py-12 md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow animate-fade-up text-accent">
            Real Estate Development &amp; Property Marketing
          </p>
          <h1
            className="animate-fade-up mt-3 font-bold text-white"
            style={{
              fontSize: "clamp(1.85rem, 4.2vw, 3.25rem)",
              lineHeight: 1.15,
              textShadow: "0 2px 14px rgba(1,22,39,0.65)",
            }}
          >
            Secure Land &amp; Homes Across Nigeria
          </h1>
          <p className="animate-fade-up mx-auto mt-4 max-w-[58ch] text-sm leading-relaxed text-white/90 sm:text-base [animation-delay:80ms]">
            Own a plot in our flagship Oliveness Garden Estate Asaba or explore verified properties
            marketed with leading partner developers.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="animate-fade-up mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:140ms]">
            <Link
              to="/properties"
              className="w-full rounded-full bg-highlight px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110 sm:w-auto"
            >
              Explore Properties
            </Link>
            <Link
              to="/our-estate"
              className="w-full rounded-full border-2 border-white/75 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/15 sm:w-auto"
            >
              Explore Our Estate
            </Link>
          </div>

          {/* Hero Property Search Interface */}
          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search properties"
            className="animate-fade-up mx-auto mt-10 max-w-3xl rounded-2xl border border-white/15 bg-white/95 p-3 shadow-lift backdrop-blur-md sm:rounded-full sm:p-2 [animation-delay:200ms]"
          >
            <div className="grid gap-2 sm:grid-cols-[1.5fr_1fr_1fr_auto] sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search estate, location or developer…"
                  aria-label="Search by estate, location or developer"
                  className="w-full rounded-xl bg-surface py-3 pl-10 pr-3 text-sm text-primary placeholder:text-muted-foreground/70 focus:outline-none sm:rounded-full sm:bg-transparent"
                />
              </div>

              <select
                aria-label="Property type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm capitalize text-primary focus:outline-none sm:border-0 sm:border-l sm:rounded-none sm:bg-transparent"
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
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm text-primary focus:outline-none sm:border-0 sm:border-l sm:rounded-none sm:bg-transparent"
              >
                <option value="">All states</option>
                {propertyStates.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary/90 sm:w-auto sm:rounded-full"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Index() {
  if (!estate) return null;

  const featured = getFeaturedProperties(4);
  const totalFeatured = publishedProperties.filter((p) => p.featured !== false).length;

  // Partner developers derived strictly from existing published partner listings
  const partnerDevelopers = Array.from(
    publishedProperties
      .filter((p) => p.listingType === "advertised")
      .reduce((acc, p) => {
        acc.set(p.developer, (acc.get(p.developer) ?? 0) + 1);
        return acc;
      }, new Map<string, number>()),
  );

  // Location counts derived from existing published listings
  const locationCounts = propertyStates.map((st) => ({
    state: st,
    count: publishedProperties.filter((p) => p.state === st).length,
  }));

  const partnerPreviewImg =
    publishedProperties.find((p) => p.listingType === "advertised" && p.image)?.image ?? estateImg;

  const categories = [
    {
      title: "Residential",
      subtitle: "Homes, duplexes & apartments",
      image: terraceImg,
      to: "/properties" as const,
      search: { category: "residential" },
    },
    {
      title: "Commercial",
      subtitle: "Commercial-ready estate plots",
      image: engineeringImg,
      to: "/properties" as const,
      search: { category: "commercial" },
    },
    {
      title: "Land",
      subtitle: "Surveyed plots with verified titles",
      image: landImg,
      to: "/properties" as const,
      search: { type: "land" },
    },
    {
      title: "Partner Properties",
      subtitle: "Marketed for partner developers",
      image: partnerPreviewImg,
      to: "/properties" as const,
      search: { listing: "advertised" },
    },
    {
      title: "Our Estate",
      subtitle: estate.name,
      image: estateImg,
      to: "/our-estate" as const,
      search: undefined,
    },
  ];

  return (
    <main>
      {/* ── SECTION 1: HERO ── */}
      <HeroSection />

      {/* ── SECTION 2: PROPERTY DISCOVERY ── */}
      <section className="bg-white py-14 md:py-20">
        <div className="site-container">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent-text">Property Discovery</p>
              <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
                Browse by Category
              </h2>
            </div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              View all listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                to={cat.to}
                search={cat.search}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-primary p-4 text-white shadow-soft transition hover:-translate-y-1 sm:p-5"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  width={500}
                  height={625}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(1,22,39,0.9) 0%, rgba(1,22,39,0.35) 55%, rgba(1,22,39,0.15) 100%)",
                  }}
                />
                <div className="relative z-10">
                  <h3 className="text-base font-bold text-white sm:text-lg">{cat.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-white/80">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: FEATURED PROPERTIES ── */}
      {featured.length > 0 && (
        <FeaturedPropertiesSection properties={featured} total={totalFeatured} />
      )}

      {/* ── SECTION 4: OUR ESTATE SHOWCASE ── */}
      <section className="bg-primary py-16 text-primary-foreground md:py-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] xl:gap-16">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lift">
            <img
              src="https://res.cloudinary.com/dgxsyq2tf/image/upload/v1798449676/photo_2026-12-28_10-15-50_yw3a3g.jpg"
              alt={estate.name}
              loading="lazy"
              width={1280}
              height={960}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-highlight px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
              Jemack&apos;s Flagship Estate
            </span>
          </div>

          <div>
            <p className="eyebrow text-accent">Our Estate</p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{estate.name}</h2>
            <p className="mt-2 font-display text-lg italic text-accent">{estate.tagline}</p>
            <p className="mt-3 flex items-start gap-2 text-sm text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{estate.fullAddress}</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              A secure, fully serviced estate in a fast-rising part of Asaba. Buy your plot today,
              then build at your own pace with support from our in-house engineering team.
            </p>

            {/* Verified estate specs */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                { icon: Ruler, label: `${estate.plotSize} plots` },
                { icon: ShieldCheck, label: `${estate.title} Title` },
                { icon: Hammer, label: "Buy & Build" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
                >
                  <Icon className="h-4 w-4 text-accent" />
                  {label}
                </span>
              ))}
            </div>

            {/* Key infrastructure & amenities */}
            <ul className="mt-6 grid grid-cols-2 gap-2.5 text-xs text-white/85 sm:text-sm">
              {estate.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/our-estate"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-primary transition hover:brightness-105"
              >
                View Our Estate
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/our-estate"
                hash="book"
                className="inline-flex items-center gap-2 rounded-full bg-highlight px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
              >
                <CalendarCheck className="h-4 w-4" />
                Book an Inspection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: WHY CHOOSE JEMACK ── */}
      <section className="site-container py-14 md:py-20">
        <div className="mb-8">
          <p className="eyebrow text-accent-text">Why Choose Jemack</p>
          <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
            Trusted delivery since 2008
          </h2>
          <p className="mt-3 max-w-[55ch] text-sm text-muted-foreground">
            A registered engineering and construction firm with a track record of safe, on-time and
            quality delivery across Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {about.values.map((v) => {
            const Icon = valueIcons[v.icon] ?? BadgeCheck;
            return (
              <div
                key={v.title}
                className="flex flex-col rounded-2xl border border-border bg-white p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15">
                  <Icon className="h-5 w-5 text-accent-text" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-primary sm:text-base">{v.shortTitle}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  {v.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats strip */}
        <div className="mt-6 overflow-hidden rounded-2xl bg-primary">
          <div className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
            <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
              <p className="text-3xl font-bold text-accent sm:text-4xl">2008</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary-foreground/65">
                Established
              </p>
            </div>
            <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
              <p className="text-3xl font-bold text-accent sm:text-4xl">3</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary-foreground/65">
                Office locations
              </p>
              <p className="mt-1 text-[11px] text-primary-foreground/45">
                {site.offices.map((o) => o.city).join(" · ")}
              </p>
            </div>
            <div className="flex flex-col items-center justify-center border-t border-white/10 px-4 py-6 text-center sm:border-t-0">
              <p className="text-3xl font-bold text-accent sm:text-4xl">20+</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary-foreground/65">
                Team members
              </p>
            </div>
            <div className="flex flex-col items-center justify-center border-t border-white/10 px-4 py-6 text-center sm:border-t-0">
              <p className="text-3xl font-bold text-accent sm:text-4xl">6</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary-foreground/65">
                Service lines
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: PARTNER DEVELOPERS & ORGANISATIONS ── */}
      <section className="bg-surface py-14 md:py-20">
        <div className="site-container">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent-text">Partner Developers</p>
              <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
                Developers We Market For
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm text-muted-foreground">
                Alongside our own estate development, we market verified properties from established
                property developers across Nigeria.
              </p>
            </div>
            <Link
              to="/properties"
              search={{ listing: "advertised" }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              Browse partner listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerDevelopers.map(([developer, count]) => (
              <Link
                key={developer}
                to="/properties"
                search={{ q: developer }}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-white p-5 transition hover:border-primary/40 hover:shadow-soft"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-accent-text">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Partner Developer
                    </span>
                  </div>
                  <h3 className="mt-1.5 truncate text-base font-bold text-primary">{developer}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {count} {count === 1 ? "property" : "properties"} listed
                  </p>
                </div>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-primary transition group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {clientNamesApproved && <ClientLogos />}
      </section>

      {/* ── SECTION 7: PROPERTY LOCATIONS ── */}
      <section className="bg-white py-14 md:py-20">
        <div className="site-container">
          <div className="mb-8">
            <p className="eyebrow text-accent-text">Locations</p>
            <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
              Explore Properties by State
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm text-muted-foreground">
              Discover land and residential developments across key Nigerian states.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {locationCounts.map(({ state, count }) => (
              <Link
                key={state}
                to="/properties"
                search={{ state }}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition hover:border-primary hover:bg-white hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-accent">
                    <Compass className="h-4 w-4" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <div className="mt-5">
                  <h3 className="text-base font-bold text-primary">{state}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {count} {count === 1 ? "listing" : "listings"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: HOW IT WORKS ── */}
      <section className="bg-primary py-14 text-primary-foreground md:py-20">
        <div className="site-container">
          <div className="mb-10">
            <p className="eyebrow text-accent">How It Works</p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Five simple steps to ownership
            </h2>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {estate.howToBuy.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent font-display text-lg font-bold text-primary">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-white">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── SECTION 9: LATEST INSIGHTS ── */}
      {posts.length > 0 && (
        <section className="bg-white py-14 md:py-20">
          <div className="site-container">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-accent-text">Latest Insights</p>
                <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
                  Property Guides &amp; Articles
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                Read all articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:border-primary/40 hover:shadow-soft sm:flex-row"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-52">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      width={600}
                      height={450}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      {post.date && (
                        <time dateTime={post.date} className="text-xs text-muted-foreground">
                          {new Date(`${post.date}T00:00:00Z`).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            timeZone: "UTC",
                          })}
                        </time>
                      )}
                      <h3 className="mt-1 text-lg font-bold text-primary group-hover:text-highlight transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-text">
                      Read guide
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION 10: FINAL CTA ── */}
      <section className="bg-accent py-14 text-primary md:py-20">
        <div className="site-container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary/80">Ready to get started?</p>
            <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
              Book a free site inspection or speak with our property team
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-primary/85 sm:text-base">
              Visit Oliveness Garden Estate Asaba in person or enquire about any of our partner
              developments across Nigeria.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/our-estate"
              hash="book"
              className="inline-flex items-center gap-2 rounded-full bg-highlight px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
            >
              <CalendarCheck className="h-4 w-4" />
              Book an Inspection
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-primary/90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
