import type { Metadata } from "next";
import { UsernameGeneratorWorkspace } from "@/components/tools/UsernameGeneratorWorkspace";

export const metadata: Metadata = {
  title: "Gaming Name Generator",
  description:
    "Generate stylized gaming names and handles across Minimal, Dark, Futuristic, Gothic, Competitive, and Aesthetic themes.",
};

export default function UsernameGeneratorPage() {
  return <UsernameGeneratorWorkspace />;
}
