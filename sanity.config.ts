"use client";

// Sanity Studio do GENi, publicado em /studio no próprio site.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "hjh36ahh";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "instituto-geni",
  title: "Instituto GENi",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // "Textos institucionais" é um documento único: não aparece no botão de criar.
    templates: (t) => t.filter(({ schemaType }) => schemaType !== "institucional"),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Conteúdo")
          .items([
            S.listItem()
              .title("Textos institucionais")
              .id("institucional")
              .child(S.document().schemaType("institucional").documentId("institucional")),
            S.divider(),
            S.documentTypeListItem("post").title("Notícias"),
            S.documentTypeListItem("project").title("Projetos"),
            S.documentTypeListItem("research").title("Pesquisa e Conhecimento"),
            S.documentTypeListItem("team").title("Equipe"),
            S.documentTypeListItem("kpi").title("KPI"),
            S.documentTypeListItem("category").title("Categoria"),
          ]),
    }),
  ],
  document: {
    actions: (prev, ctx) =>
      ctx.schemaType === "institucional" ? prev.filter(({ action }) => !["duplicate", "delete", "unpublish"].includes(action || "")) : prev,
  },
});
