import { Pesquisa } from "@/views/pages";

export const revalidate = 60;

export const metadata = { title: "Pesquisa & Conhecimento" };

export default function Page() {
  return <Pesquisa lang="pt" />;
}
