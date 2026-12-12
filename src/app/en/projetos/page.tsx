import { Projetos } from "@/views/pages";

export const revalidate = 60;

export const metadata = { title: "Projetos" };

export default function Page() {
  return <Projetos lang="en" />;
}
