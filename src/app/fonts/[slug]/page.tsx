import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FontDetailView } from "@/components/fonts/FontDetailView";
import { FONT_REGISTRY, getFontBySlug } from "@/lib/fonts/registry";

interface FontDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FONT_REGISTRY.map((font) => ({ slug: font.id }));
}

export async function generateMetadata({
  params,
}: FontDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const font = getFontBySlug(slug);

  if (!font) {
    return {
      title: "Font Not Found",
    };
  }

  return {
    title: `${font.name} (${font.category})`,
    description: `${font.editorialNote} Available weights: ${font.availableWeights.join(", ")}. Licensed under ${font.licenseName}.`,
  };
}

export default async function FontDetailPage({
  params,
}: FontDetailPageProps) {
  const { slug } = await params;
  const font = getFontBySlug(slug);

  if (!font) {
    notFound();
  }

  return <FontDetailView font={font} />;
}
