import type { Metadata } from "next";
import { UsernameGeneratorWorkspace } from "@/components/tools/UsernameGeneratorWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gaming Name Generator",
  description:
    "Generate stylized gaming names and handles across Minimal, Dark, Futuristic, Gothic, Competitive, and Aesthetic themes.",
  path: "/username-generator",
});

export default function UsernameGeneratorPage() {
  return <UsernameGeneratorWorkspace />;
}
