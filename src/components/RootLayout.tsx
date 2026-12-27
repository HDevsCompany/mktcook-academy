import { Info } from "lucide-react";
import { Outlet, ScrollRestoration } from "react-router";

/** Envuelve todas las páginas: garantiza que el aviso de demo se vea siempre. */
export function RootLayout() {
  return (
    <>
      <div role="note" className="sticky top-0 z-[60] h-9 bg-[#FFC789] text-[#4A2500] flex items-center justify-center gap-2 px-3 text-xs sm:text-sm font-semibold">
        <Info className="w-4 h-4 shrink-0" aria-hidden />
        Demo de portafolio, con datos de ejemplo
      </div>
      <Outlet />
      {/* Cada dirección recuerda su propia posición de desplazamiento */}
      <ScrollRestoration getKey={(l) => (l.key === "default" ? l.pathname : l.key)} />
    </>
  );
}
