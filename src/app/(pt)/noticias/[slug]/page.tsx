import type { Metadata } from "next";
import { NoticiaDetalhe } from "@/views/pages";
import { getPosts, getPost, pick } from "@/lib/data";

export const revalidate = 60;

export async function generateStaticParams() {
  // Se o Sanity estiver fora do ar no momento do build, as páginas são geradas no primeiro acesso.
  try {
    return (await getPosts()).map((d) => ({ slug: d.slug.current }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = await getPost((await params).slug);
  return { title: d ? pick("pt", d.title, d.titleEng) : undefined };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <NoticiaDetalhe lang="pt" slug={(await params).slug} />;
}
