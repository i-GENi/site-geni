import { Contato } from "@/views/pages";

export const revalidate = 60;

export const metadata = { title: "Contato" };

export default function Page() {
  return <Contato lang="pt" />;
}
