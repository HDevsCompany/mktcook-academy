import { ArrowRight, Award, BookOpen, CheckCircle2, Clock, PlayCircle, Star } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { Foto } from "../components/Foto";
import { useCarrito } from "../context/Carrito";
import { buscarCurso, dinero } from "../data/cursos";
import NoEncontrada from "./NoEncontrada";

export default function DetalleCurso() {
  const { id } = useParams();
  const navegar = useNavigate();
  const { items, agregar } = useCarrito();
  const curso = buscarCurso(id);
  if (!curso) return <NoEncontrada />;

  const enCarrito = items.some((c) => c.id === curso.id);
  const dato = "flex items-center gap-2 bg-[#2F505E]/60 px-4 py-2 rounded-lg border border-[#2F505E]";

  return (
    <div>
      <section className="relative py-16 lg:py-24 overflow-hidden border-b border-[#2F505E]/50">
        <Foto id={curso.foto} alt="" ancho={1600} prioridad className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#15313D]/80 to-[#15313D]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          <div className="flex-1">
            <Link to="/cursos" className="text-sm text-[#9CCBE0] hover:text-white font-semibold">Cursos / {curso.categoria}</Link>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold my-6 leading-tight">{curso.titulo}</h1>
            <p className="text-[#d8dee1] text-lg sm:text-xl mb-8 max-w-2xl leading-relaxed">{curso.descripcion}</p>
            <div className="flex flex-wrap gap-3 text-sm font-medium mb-10">
              <span className={dato}><Star className="w-5 h-5 text-[#FFC789] fill-current" aria-hidden />{curso.valoracion}</span>
              <span className={dato}><Clock className="w-5 h-5 text-[#65A5C0]" aria-hidden />{curso.semanas} semanas</span>
              <span className={dato}><BookOpen className="w-5 h-5 text-[#FFC789]" aria-hidden />{curso.modulos.length} módulos</span>
              <span className={dato}><Award className="w-5 h-5 text-[#65A5C0]" aria-hidden />Nivel {curso.nivel.toLowerCase()}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => { agregar(curso.id); navegar("/carrito"); }} className="bg-[#FFC789] hover:bg-[#eaa861] text-[#4A2500] px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-colors">
                {enCarrito ? "Ver en el carrito" : `Inscribirse por ${dinero(curso.precio)}`} <ArrowRight className="w-5 h-5" aria-hidden />
              </button>
              <a href="#plan" className="px-8 py-4 rounded-full font-semibold text-lg text-center border border-[#65A5C0]/60 bg-[#2F505E]/30 hover:bg-[#2F505E]">Ver plan de estudios</a>
            </div>
          </div>
          <div className="w-full lg:w-[420px] shrink-0 bg-[#0b1b22]/90 border border-[#2F505E] rounded-3xl p-6 shadow-2xl">
            <Foto id={curso.foto} alt={`Imagen del curso ${curso.titulo}`} className="rounded-2xl aspect-video w-full object-cover mb-6" />
            <h2 className="text-2xl font-bold mb-4">Lo que aprenderás</h2>
            <ul className="space-y-3">
              {curso.aprenderas.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[#d8dee1]"><CheckCircle2 className="w-5 h-5 text-[#65A5C0] shrink-0 mt-0.5" aria-hidden />{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="plan" className="py-20 bg-[#0F242C] scroll-mt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-10">Plan de Estudios</h2>
          <ol className="space-y-5">
            {curso.modulos.map((m, i) => (
              <li key={m.titulo} className="bg-[#15313D] border border-[#2F505E] rounded-2xl p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-2">
                  <span className="text-[#65A5C0] font-bold">Módulo {i + 1}</span>
                  <span className="flex items-center gap-2 text-[#C6C6C6]"><PlayCircle className="w-4 h-4 text-[#65A5C0]" aria-hidden />{m.lecciones} lecciones</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">{m.titulo}</h3>
                <p className="text-[#C6C6C6] leading-relaxed">{m.descripcion}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
