import { Filter } from "lucide-react";
import { useState } from "react";
import { TarjetaCurso } from "../components/TarjetaCurso";
import { CATEGORIAS, NIVELES, cursos } from "../data/cursos";

const TODOS = "Todos";

function Opciones({ nombre, opciones, valor, onCambio, activo }: { nombre: string; opciones: string[]; valor: string; onCambio: (v: string) => void; activo: string }) {
  return (
    <div role="group" aria-label={nombre} className="flex gap-2 sm:gap-3">
      {[TODOS, ...opciones].map((o) => (
        <button key={o} aria-pressed={valor === o} onClick={() => onCambio(o)}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold border whitespace-nowrap transition-colors ${valor === o ? activo : "border-white/20 bg-white/10 text-[#d8dee1] hover:bg-white/20"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

export default function Catalogo() {
  const [categoria, setCategoria] = useState(TODOS);
  const [nivel, setNivel] = useState(TODOS);
  const visibles = cursos.filter((c) => (categoria === TODOS || c.categoria === categoria) && (nivel === TODOS || c.nivel === nivel));

  return (
    <div className="bg-gradient-to-b from-[#15313D] via-[#24495a] to-[#15313D] min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Nuestros Cursos</h1>
        <p className="text-[#C6C6C6] text-lg max-w-2xl mx-auto">Formación en posicionamiento, recompra y construcción de marcas para la industria de alimentos.</p>
      </div>

      <div className="lg:sticky lg:top-29 z-30 bg-[#2a4d5b] border-y border-white/15 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
          <span className="flex items-center gap-2 font-bold shrink-0">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#65A5C0] to-[#FFC789] flex items-center justify-center" aria-hidden><Filter className="w-4 h-4" /></span>
            Filtrar por:
          </span>
          <div className="overflow-x-auto -mx-4 px-4 py-1 lg:mx-0 lg:px-1"><Opciones nombre="Tema" opciones={CATEGORIAS} valor={categoria} onCambio={setCategoria} activo="bg-[#FFC789] border-[#FFC789] text-[#4A2500]" /></div>
          <div className="overflow-x-auto -mx-4 px-4 py-1 lg:mx-0 lg:px-1"><Opciones nombre="Nivel" opciones={NIVELES} valor={nivel} onCambio={setNivel} activo="bg-gradient-to-r from-[#65A5C0] to-[#FFC789] border-transparent text-[#15313D]" /></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="sr-only" role="status">{visibles.length} cursos encontrados</p>
        {visibles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">{visibles.map((c) => <TarjetaCurso key={c.id} curso={c} />)}</div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl mb-5">No hay cursos con esos filtros.</p>
            <button onClick={() => { setCategoria(TODOS); setNivel(TODOS); }} className="text-[#FFC789] font-semibold underline">Quitar filtros</button>
          </div>
        )}
      </div>
    </div>
  );
}
