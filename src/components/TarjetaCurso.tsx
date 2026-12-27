import { Clock, Star, Users } from "lucide-react";
import { Link } from "react-router";
import { dinero, type Curso } from "../data/cursos";
import { Foto } from "./Foto";

export function TarjetaCurso({ curso }: { curso: Curso }) {
  return (
    <article className="relative bg-gradient-to-b from-[#2F505E] to-[#2F505E]/60 rounded-3xl overflow-hidden border border-[#65A5C0]/30 hover:border-[#65A5C0]/70 transition-all hover:-translate-y-1 hover:shadow-2xl flex flex-col group">
      <div className="relative h-56 overflow-hidden">
        <Foto id={curso.foto} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d3f4c] to-transparent to-60%" />
        <span className="absolute top-4 left-4 bg-[#FFC789] text-[#4A2500] font-semibold px-4 py-1.5 rounded-full text-sm">{curso.categoria}</span>
        <span className="absolute top-4 right-4 bg-[#15313D]/85 border border-white/20 font-semibold px-4 py-1.5 rounded-full text-sm">{curso.nivel}</span>
      </div>
      <div className="p-7 flex flex-col flex-1">
        <h3 className="text-2xl font-bold leading-tight mb-3">
          <Link to={`/cursos/${curso.id}`} className="hover:text-[#FFC789] transition-colors">{curso.titulo}</Link>
        </h3>
        <p className="text-[#d8dee1] leading-relaxed mb-6">{curso.descripcion}</p>
        <div className="mt-auto flex items-center gap-4 text-sm text-[#d8dee1] pb-5 border-b border-white/20">
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#65A5C0]" aria-hidden />{curso.semanas} semanas</span>
          <span className="flex items-center gap-1.5" title="Alumnos (dato de ejemplo)"><Users className="w-4 h-4 text-[#65A5C0]" aria-hidden />{curso.alumnos}</span>
          <span className="ml-auto flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full font-bold text-white"><Star className="w-4 h-4 fill-[#FFC789] text-[#FFC789]" aria-hidden />{curso.valoracion}</span>
        </div>
        <div className="pt-5 flex items-end justify-between">
          <div>
            <div className="text-sm text-[#C6C6C6]">Inversión</div>
            <div className="font-serif text-3xl font-bold mkt-price">{dinero(curso.precio)}</div>
          </div>
          <Link to={`/cursos/${curso.id}`} aria-label={`Ver más sobre ${curso.titulo}`} className="bg-[#FFC789] hover:bg-[#eaa861] text-[#4A2500] px-5 py-2.5 rounded-full font-semibold text-sm transition-colors">Ver más</Link>
        </div>
      </div>
    </article>
  );
}
