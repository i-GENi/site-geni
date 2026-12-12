import { QuemSomos } from "@/views/pages";

export const revalidate = 60;

export const metadata = { title: "Quem somos" };

export default function Page() {
  return <QuemSomos lang="pt" />;
}
