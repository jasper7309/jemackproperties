import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { estates } from "@/data/estates";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useConsent } from "./Consent";
import { pageCopy } from "@/data/pages";

export function Footer() {
  const { settings } = useConsent();
  const estateName = estates[0]?.name ?? "Oliveness Garden Estate Asaba";

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="site-container grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-6">
        {/* Brand column */}
        <div className="lg:col-span-2">
          <Logo inverted />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            The real estate arm of {site.parent} ({site.rc}). Secure titles, serviced estates and
            homes built with engineering precision.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.socials.youtube}
              aria-label="YouTube"
              target="_blank"
              rel="noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full bg-primary-foreground/10 transition hover:bg-primary-foreground/20"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a
              href={site.socials.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full bg-primary-foreground/10 transition hover:bg-primary-foreground/20"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href={site.socials.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full bg-primary-foreground/10 transition hover:bg-primary-foreground/20"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Properties & Our Estate */}
        <div>
          <h3 className="text-base font-semibold text-primary-foreground">Properties</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            <li>
              <Link to="/properties" className="transition hover:text-primary-foreground">
                All Properties
              </Link>
            </li>
            <li>
              <Link
                to="/properties"
                search={{ category: "residential" }}
                className="transition hover:text-primary-foreground"
              >
                Residential
              </Link>
            </li>
            <li>
              <Link
                to="/properties"
                search={{ category: "commercial" }}
                className="transition hover:text-primary-foreground"
              >
                Commercial
              </Link>
            </li>
            <li>
              <Link
                to="/properties"
                search={{ type: "land" }}
                className="transition hover:text-primary-foreground"
              >
                Land
              </Link>
            </li>
            <li>
              <Link
                to="/properties"
                search={{ listing: "advertised" }}
                className="transition hover:text-primary-foreground"
              >
                Partner Properties
              </Link>
            </li>
            <li className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Our Estate
              </p>
              <Link
                to="/our-estate"
                className="mt-1 block font-medium text-primary-foreground transition hover:text-accent"
              >
                {estateName}
              </Link>
            </li>
            <li>
              <Link
                to="/our-estate"
                hash="book"
                className="font-medium text-highlight transition hover:brightness-110"
              >
                Book an Inspection
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Pages */}
        <div>
          <h3 className="text-base font-semibold text-primary-foreground">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            <li>
              <Link to="/about" className="transition hover:text-primary-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/our-agents" className="transition hover:text-primary-foreground">
                Our Realtors
              </Link>
            </li>
            <li>
              <Link to="/services" className="transition hover:text-primary-foreground">
                Services
              </Link>
            </li>
            <li>
              <Link to="/projects" className="transition hover:text-primary-foreground">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/blog" className="transition hover:text-primary-foreground">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="transition hover:text-primary-foreground">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-primary-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-base font-semibold text-primary-foreground">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="transition hover:text-primary-foreground"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="text-base font-semibold text-primary-foreground">Contact</h3>
          <ul className="mt-4 space-y-2 text-xs text-primary-foreground/75">
            {site.offices.map((o) => (
              <li key={o.city} className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>
                  <strong className="text-primary-foreground">{o.city}:</strong> {o.address}
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 text-sm">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a
                  href={`tel:${p.tel}`}
                  className="flex items-center gap-2 transition hover:text-primary-foreground/70"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary-foreground" />
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 transition hover:text-primary-foreground/70"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary-foreground" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="site-container flex flex-col gap-2 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy">{pageCopy.legal.privacyTitle}</Link>
            <Link to="/terms">{pageCopy.legal.termsTitle}</Link>
            <Button
              variant="link"
              onClick={settings}
              className="h-auto p-0 text-xs text-primary-foreground/80"
            >
              {pageCopy.cookie.settings}
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
