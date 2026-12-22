import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: { globalNotFound: true },
  typedRoutes: false,
  typescript: {
    // El gate local de MaatWork (preset sueno-claro de HerMaatOS, etc/gates.toml) exporta
    // MAAT_GATE_TYPECHECK_PASSED=1 sólo si su paso `lint` (next typegen + tsc --noEmit) pasó en ese
    // mismo checkout y árbol: ese chequeo ya cubre lo que valida `next build`. Sin la variable
    // (Vercel, CI, build local) los tipos se siguen chequeando en el build.
    ignoreBuildErrors: process.env.MAAT_GATE_TYPECHECK_PASSED === "1",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
