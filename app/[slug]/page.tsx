import { notFound } from "next/navigation";
import { Experience } from "../../components/Experience";
import { experiences } from "../../components/experience-data";
import type { Metadata } from "next";

export function generateStaticParams() { return Object.keys(experiences).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!(slug in experiences)) return {};
  const item = experiences[slug as keyof typeof experiences];
  return { title: item.title.replace("\n", " "), description: item.subtitle };
}

export default async function ExperienceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(slug in experiences)) notFound();
  return <Experience slug={slug as keyof typeof experiences} />;
}
