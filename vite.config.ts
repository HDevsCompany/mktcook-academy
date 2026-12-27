import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Política de seguridad que se agrega solo al sitio publicado.
 * connect-src 'none' y form-action 'none' hacen que el propio navegador
 * bloquee cualquier intento de enviar datos: la demo no puede hacerlo.
 */
function politicaDemo(): Plugin {
  return {
    name: "politica-demo",
    apply: "build",
    transformIndexHtml: () => [
      {
        tag: "meta",
        attrs: {
          "http-equiv": "Content-Security-Policy",
          content: [
            "default-src 'self'",
            "img-src 'self' data: https://images.unsplash.com",
            "style-src 'self' 'unsafe-inline'",
            "font-src 'self' data:",
            "connect-src 'none'",
            "form-action 'none'",
            "base-uri 'self'",
          ].join("; "),
        },
        injectTo: "head-prepend",
      },
    ],
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), politicaDemo()],
});
