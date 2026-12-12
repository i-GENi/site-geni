import { ComoAtuamos } from "@/views/pages";

export const revalidate = 60;

export const metadata = { title: "Como atuamos" };

export default function Page() {
  return <ComoAtuamos lang="pt" />;
}
