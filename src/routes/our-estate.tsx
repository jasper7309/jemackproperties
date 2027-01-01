import { createFileRoute } from "@tanstack/react-router";
import { estates } from "@/data/estates";
import { seo } from "@/components/site/PageShell";
import { EstatePage } from "@/components/estate/EstatePage";

const estate = estates[0];

export const Route = createFileRoute("/our-estate")({
  head: () =>
    estate
      ? seo(
          `${estate.name} | Jemack Properties`,
          `${estate.name} in ${estate.location}: ${estate.plotSize} plots with ${estate.title}, paved roads, drainage, street lights and 24/7 security.`,
        )
      : seo("Our Estate | Jemack Properties", "Explore Jemack Properties' estate development."),
  component: OurEstateRoute,
});

function OurEstateRoute() {
  if (!estate) return null;
  return <EstatePage estate={estate} />;
}
