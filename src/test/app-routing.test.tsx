import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const routes = [
    "/",
    "/our-estate",
    "/properties",
    "/properties/oliveness-garden-estate",
    "/properties/amen-estate-phase-3",
    "/our-agents",
    "/services",
    "/projects",
    "/about",
    "/blog",
    "/faqs",
    "/contact",
  ];

  for (const path of routes) {
    it(`matches a page for ${path} instead of falling back to not found`, () => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  }
});
