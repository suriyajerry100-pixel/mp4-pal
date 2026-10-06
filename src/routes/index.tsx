import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suriya Prakash S — Portfolio" },
      { name: "description", content: "A personal portfolio of Suriya Prakash S: selected projects, experiments, and notes from somewhere between AI, software, and ideas." },
      { property: "og:title", content: "Suriya Prakash S — Portfolio" },
      { property: "og:description", content: "Selected work and experiments by Suriya Prakash S, an engineering student curious about AI, software, automation, and ideas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
