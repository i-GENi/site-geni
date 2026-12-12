import type { NextConfig } from "next";

const config: NextConfig = {
  // A prévia local (SNAPSHOT=1) gera um site estático; em produção, o site é dinâmico com cache de 60 s.
  ...(process.env.SNAPSHOT ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default config;
