import { useState } from "react";

interface Props {
  id: string;
  alt: string;
  ancho?: number;
  className?: string;
  prioridad?: boolean;
}

/** Foto de Unsplash. Si no carga, queda un fondo de color en lugar de un ícono roto. */
export function Foto({ id, alt, ancho = 800, className = "", prioridad = false }: Props) {
  const [fallo, setFallo] = useState(false);
  if (fallo) {
    return <div role={alt ? "img" : undefined} aria-label={alt || undefined} className={`bg-gradient-to-br from-[#2F505E] to-[#15313D] ${className}`} />;
  }
  return (
    <img
      src={`https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${ancho}`}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      onError={() => setFallo(true)}
      className={className}
    />
  );
}
