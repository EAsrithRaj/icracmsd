import { createFileRoute } from "@tanstack/react-router";
import ConferenceSite from "@/components/ConferenceSite";

const title = "ICRACMSD-2026 | Anurag University, Hyderabad";
const description =
  "International Conference on Recent Advances in Chemical Science, Materials for Sustainability and Drug Discovery, hosted by Anurag University, Hyderabad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ConferenceSite />;
}
