import type { Metadata } from "next";
import { ProjetoDetalhe } from "@/views/pages";
import { getProjects, getProject, pick } from "@/lib/data";

export const revalidate = 60;

export async function generateStaticParams() {
  // Se o Sanity estiver fora do ar no momento do build, as páginas são geradas no primeiro acesso.
  try {
    return (await getProjects()).map((d) => ({ slug: d.slug.current }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = await getProject((await params).slug);
  return { title: d ? pick("en", d.title, d.titleEng) : undefined };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProjetoDetalhe lang="en" slug={(await params).slug} />;
}
