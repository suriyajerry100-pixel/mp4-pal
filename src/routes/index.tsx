import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suriya Prakash S — AI/ML Student, Builder & Co-Founder" },
      { name: "description", content: "Portfolio of Suriya Prakash S, a second-year AI/ML student exploring software, automation, startups, and digital business through practical projects." },
      { property: "og:title", content: "Suriya Prakash S — AI/ML Student, Builder & Co-Founder" },
      { property: "og:description", content: "Projects, experiences, and experiments from a young AI/ML builder exploring technology and entrepreneurship." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
