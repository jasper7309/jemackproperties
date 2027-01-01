import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

const propertyLinks = [
  { to: "/properties" as const, search: {}, label: "All Properties" },
  { to: "/properties" as const, search: { category: "residential" }, label: "Residential" },
  { to: "/properties" as const, search: { category: "commercial" }, label: "Commercial" },
  { to: "/properties" as const, search: { type: "land" }, label: "Land" },
  { to: "/properties" as const, search: { listing: "advertised" }, label: "Partner Properties" },
];

const primaryLinks = [
  { to: "/" as const, label: "Home" },
  // Properties dropdown is rendered after Home
  { to: "/our-estate" as const, label: "Our Estate" },
  { to: "/our-agents" as const, label: "Our Realtors" },
  { to: "/services" as const, label: "Services" },
  { to: "/about" as const, label: "About Us" },
  { to: "/blog" as const, label: "Blog" },
  { to: "/contact" as const, label: "Contact" },
] as const;

const secondaryMobileLinks = [
  { to: "/projects" as const, label: "Projects" },
  { to: "/faqs" as const, label: "FAQs" },
] as const;

export function Navbar() {
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const [propsDropdownOpen, setPropsDropdownOpen] = useState(false);
  const [mobilePropsOpen, setMobilePropsOpen] = useState(false);
  const lastY = useRef(0);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 10) {
        setVisible(true);
      } else if (y < lastY.current) {
        setVisible(true);
      } else {
        setVisible(false);
        setPropsDropdownOpen(false);
      }
      lastY.current = y;
    };
    lastY.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setPropsDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!propsDropdownOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPropsDropdownOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPropsDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [propsDropdownOpen]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.querySelector<HTMLButtonElement>('[aria-label="Close menu"]')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.querySelector<HTMLButtonElement>('[aria-label="Open menu"]')?.focus();
      }
      if (event.key === "Tab") {
        const elements = Array.from(
          document.querySelectorAll<HTMLElement>("#mobile-menu a, #mobile-menu button"),
        );
        const first = elements[0];
        const last = elements.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isPropertiesActive =
    pathname === "/properties" ||
    (pathname.startsWith("/properties/") && pathname !== "/properties/oliveness-garden-estate");
  const isEstateActive =
    pathname === "/our-estate" || pathname === "/properties/oliveness-garden-estate";

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-surface/95 backdrop-blur-md transition-transform duration-300 shadow-soft",
          visible ? "translate-y-0" : "-translate-y-full",
        ].join(" ")}
      >
        <nav
          className="site-container flex items-center justify-between gap-4 py-3.5"
          aria-label="Primary"
        >
          <Link to="/" aria-label={site.name} className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-5 xl:gap-6 lg:flex">
            <li>
              <Link
                to="/"
                activeOptions={{ exact: true }}
                className="text-[13px] font-bold text-foreground underline-offset-4 transition-colors hover:text-accent-text whitespace-nowrap"
                activeProps={{
                  className:
                    "text-[13px] font-bold text-accent-text underline underline-offset-4 whitespace-nowrap",
                }}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Home
              </Link>
            </li>

            {/* Properties dropdown */}
            <li
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setPropsDropdownOpen(true)}
              onMouseLeave={() => setPropsDropdownOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setPropsDropdownOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={propsDropdownOpen}
                aria-controls="desktop-properties-menu"
                onClick={() => setPropsDropdownOpen((v) => !v)}
                className={[
                  "inline-flex items-center gap-1 text-[13px] font-bold underline-offset-4 transition-colors hover:text-accent-text whitespace-nowrap",
                  isPropertiesActive ? "text-accent-text underline" : "text-foreground",
                ].join(" ")}
              >
                Properties
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${propsDropdownOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {propsDropdownOpen && (
                <div
                  id="desktop-properties-menu"
                  className="absolute left-0 top-full pt-2.5 w-56 z-50"
                >
                  <ul className="rounded-2xl border border-border bg-white p-2 shadow-lift">
                    {propertyLinks.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          search={item.search}
                          onClick={() => setPropsDropdownOpen(false)}
                          className="block rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-primary transition hover:bg-surface hover:text-accent-text"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            {primaryLinks.slice(1).map((l) => {
              const active =
                l.to === "/our-estate"
                  ? isEstateActive
                  : pathname === l.to || pathname.startsWith(`${l.to}/`);
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={[
                      "text-[13px] font-bold underline-offset-4 transition-colors hover:text-accent-text whitespace-nowrap",
                      active ? "text-accent-text underline" : "text-foreground",
                    ].join(" ")}
                    aria-current={active ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/our-estate"
              hash="book"
              className="hidden rounded-full bg-highlight px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-highlight-foreground transition hover:brightness-110 sm:inline-flex whitespace-nowrap"
            >
              Book an Inspection
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-muted text-primary lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile menu — rendered outside <header> so it isn't clipped by the header's transform */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto p-6 lg:hidden"
          style={{ background: "#011627" }}
        >
          {/* Top row: logo + close */}
          <div className="flex items-center justify-between">
            <Logo inverted />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav links */}
          <ul className="mt-8 flex flex-col" role="list">
            <li>
              <Link
                to="/"
                className="flex min-h-[52px] items-center border-b border-white/10 text-xl font-semibold text-white transition hover:text-white/70"
                activeProps={{
                  className:
                    "flex min-h-[52px] items-center border-b border-white/10 text-xl font-semibold text-white underline decoration-highlight underline-offset-4",
                }}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Home
              </Link>
            </li>

            {/* Expandable Properties group */}
            <li className="border-b border-white/10">
              <button
                type="button"
                aria-expanded={mobilePropsOpen}
                aria-controls="mobile-properties-submenu"
                onClick={() => setMobilePropsOpen((v) => !v)}
                className="flex min-h-[52px] w-full items-center justify-between text-xl font-semibold text-white transition hover:text-white/70"
              >
                <span>Properties</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${mobilePropsOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {mobilePropsOpen && (
                <ul
                  id="mobile-properties-submenu"
                  className="mb-3 ml-3 flex flex-col gap-1 border-l border-white/15 pl-4"
                >
                  {propertyLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        search={item.search}
                        onClick={() => setOpen(false)}
                        className="flex min-h-[42px] items-center text-base font-medium text-white/80 transition hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {primaryLinks.slice(1).map((l) => {
              const active = l.to === "/our-estate" ? isEstateActive : pathname === l.to;
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={[
                      "flex min-h-[52px] items-center border-b border-white/10 text-xl font-semibold text-white transition hover:text-white/70",
                      active ? "underline decoration-highlight underline-offset-4" : "",
                    ].join(" ")}
                    aria-current={active ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}

            {/* Secondary links */}
            <li className="pt-4">
              <p className="text-xs font-bold uppercase tracking-widest text-white/40">Resources</p>
              <div className="mt-2 flex flex-wrap gap-3">
                {secondaryMobileLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </li>
          </ul>

          {/* Book an Inspection CTA */}
          <Link
            to="/our-estate"
            hash="book"
            onClick={() => setOpen(false)}
            className="mt-8 rounded-full bg-highlight px-6 py-4 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:brightness-110"
          >
            Book an Inspection
          </Link>
        </div>
      )}
    </>
  );
}
