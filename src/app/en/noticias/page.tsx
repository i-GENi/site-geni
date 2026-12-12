import { Noticias } from "@/views/pages";

export const revalidate = 60;

export const metadata = { title: "Notícias" };

export default function Page() {
  return <Noticias lang="en" />;
}
