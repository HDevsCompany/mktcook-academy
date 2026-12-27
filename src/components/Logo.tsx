/** Logotipo escrito con texto. Para usar el oficial, reemplazar este contenido por una imagen. */
export function Logo({ grande = false }: { grande?: boolean }) {
  return (
    <span className="inline-flex flex-col items-center text-white leading-none" role="img" aria-label="MKT Cook Academy">
      <span aria-hidden className={`font-sans font-bold tracking-tight ${grande ? "text-4xl" : "text-2xl sm:text-3xl"}`}>
        M<span className="text-[0.72em]">K</span>T&#8202;COOK
      </span>
      <span aria-hidden className={`font-serif font-semibold tracking-wider ${grande ? "text-sm" : "text-xs"} mt-1`}>ACADEMY</span>
    </span>
  );
}
