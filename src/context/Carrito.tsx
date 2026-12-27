import { createContext, useContext, useState, type ReactNode } from "react";
import { cursos, type Curso } from "../data/cursos";

interface Valor {
  items: Curso[];
  total: number;
  agregar: (id: string) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
}

const Contexto = createContext<Valor | null>(null);

/** El carrito vive solo en la memoria de la página: se vacía al recargar. */
export function CarritoProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const items = cursos.filter((c) => ids.includes(c.id));

  const valor: Valor = {
    items,
    total: items.reduce((suma, c) => suma + c.precio, 0),
    agregar: (id) => setIds((previos) => (previos.includes(id) ? previos : [...previos, id])),
    quitar: (id) => setIds((previos) => previos.filter((x) => x !== id)),
    vaciar: () => setIds([]),
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useCarrito() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  return valor;
}
