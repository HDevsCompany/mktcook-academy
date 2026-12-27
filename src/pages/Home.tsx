import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router";
import { Foto } from "../components/Foto";
import { TarjetaCurso } from "../components/TarjetaCurso";
import { cursos } from "../data/cursos";

const beneficios = [
  { icono: "🎯", texto: "Aprende de expertos de la industria" },
  { icono: "⚡", texto: "100% online y a tu ritmo" },
  { icono: "📈", texto: "Estrategias aplicadas a marcas" },
  { icono: "🏆", texto: "Certificación profesional" },
];

const galeria = [
  { foto: "photo-1758634553706-662cb7e38de4", etiqueta: "Fotografía", titulo: "Dirección de Arte Gastronómica", color: "bg-[#65A5C0] text-[#15313D]" },
  { foto: "photo-1611930021698-a55ec4d5fe6e", etiqueta: "Branding", titulo: "Identidad de Marca", color: "bg-[#FFC789] text-[#4A2500]" },
  { foto: "photo-1663177239807-11d4d94a6d5f", etiqueta: "Packaging", titulo: "Diseño de Envases", color: "bg-[#4A2500] text-white" },
  { foto: "photo-1771285119294-7810ce89eaa5", etiqueta: "Campañas", titulo: "Lanzamientos de Producto", color: "bg-[#C6C6C6] text-[#15313D]" },
];

const pasos = [
  { titulo: "Elige tu programa", texto: "Filtra el catálogo por tema y nivel, y revisa el plan de estudios.", a: "/cursos", enlace: "Ir al catálogo" },
  { titulo: "Simula tu inscripción", texto: "Agrega cursos al carrito y completa la compra sin pagar nada.", a: "/carrito", enlace: "Ver el carrito" },
  { titulo: "Aprende desde tu panel", texto: "Sigue tu avance por curso en el panel del alumno.", a: "/dashboard", enlace: "Abrir el panel" },
];

export default function Home() {
  return (
    <div className="w-full overflow-x-clip">
      <section className="relative">
        <Foto id="photo-1677938778259-4434874390f5" alt="" ancho={1800} prioridad className="absolute inset-0 w-full h-full object-cover grayscale-[40%]" />
        <div className="absolute inset-0 bg-[#15313D]/80" />
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 text-center"
        >
          <p className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15313D] border border-[#65A5C0]/60 text-sm font-semibold mb-10">
            <span className="w-2 h-2 rounded-full bg-[#FFC789]" aria-hidden />
            Formación especializada en Marketing Culinario
          </p>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.1] text-balance mb-8">
            Domina el arte de las <span className="mkt-gradient-text">marcas</span> que dominan el mercado
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto mb-5 text-balance">Fotografía gastronómica, branding, packaging y estrategia para productos alimenticios.</p>
          <p className="text-lg text-[#9CCBE0] font-medium mb-10 text-balance">Transforma productos en marcas líderes con impacto real en el consumidor.</p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 mb-20">
            <Link to="/cursos" className="bg-[#FFC789] hover:bg-[#ffd9ad] text-[#4A2500] px-9 py-5 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-3">
              Explorar Programas <ArrowRight className="w-5 h-5" aria-hidden />
            </Link>
            <a href="#como-funciona" className="px-9 py-3.5 rounded-full font-bold text-lg flex items-center justify-center gap-3 border-2 border-[#65A5C0]/70 bg-[#15313D]/90 hover:bg-[#2F505E] transition-colors">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#65A5C0] to-[#FFC789] flex items-center justify-center" aria-hidden><Play className="w-4 h-4 fill-white" /></span>
              Ver cómo funciona
            </a>
          </div>

          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {beneficios.map((b) => (
              <li key={b.texto} className="bg-[#15313D]/90 border border-[#65A5C0]/40 rounded-2xl px-4 py-7 font-semibold">
                <span className="block text-4xl mb-3" aria-hidden>{b.icono}</span>{b.texto}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      <section className="py-24 bg-[#0F242C] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-5">Así se construyen las marcas que <span className="text-[#FFC789]">dominan el mercado</span></h2>
          <p className="text-xl text-[#C6C6C6] max-w-2xl mx-auto">Branding, packaging y estrategia en la industria alimentaria</p>
        </div>
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {/* Se repite la lista para que el movimiento no tenga cortes */}
          {[...galeria, ...galeria, ...galeria, ...galeria].map((g, i) => (
            <div key={i} aria-hidden={i >= galeria.length} className="w-[300px] sm:w-[400px] h-[300px] mr-6 rounded-2xl overflow-hidden relative shrink-0 group">
              <Foto id={g.foto} alt="" ancho={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
              <div className="absolute bottom-6 left-6">
                <span className={`${g.color} text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block`}>{g.etiqueta}</span>
                <h3 className="text-2xl font-bold">{g.titulo}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="como-funciona" className="py-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">Cómo funciona</h2>
          <ol className="grid md:grid-cols-3 gap-6">
            {pasos.map((p, i) => (
              <li key={p.a} className="mkt-glass rounded-3xl p-8 flex flex-col">
                <span className="font-serif text-5xl font-bold text-[#FFC789] mb-4" aria-hidden>{i + 1}</span>
                <h3 className="text-2xl font-bold mb-2">{p.titulo}</h3>
                <p className="text-[#C6C6C6] leading-relaxed mb-6">{p.texto}</p>
                <Link to={p.a} className="mt-auto inline-flex items-center gap-2 text-[#FFC789] hover:text-white font-semibold">{p.enlace} <ArrowRight className="w-4 h-4" aria-hidden /></Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#2F505E]/70 to-[#15313D] border border-[#65A5C0]/20 rounded-3xl px-6 py-14 md:p-20 text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto leading-tight">Diplomado en <span className="mkt-gradient-text">Marketing de Marcas de Consumo</span></h2>
          <p className="text-lg md:text-xl text-[#C6C6C6] max-w-3xl mx-auto mb-10 leading-relaxed">
            Una formación diseñada para profesionales que buscan dominar el posicionamiento, la recompra y la construcción de marcas dentro de la industria de alimentos.
          </p>
          <Link to="/cursos/diplomado" className="inline-flex bg-white hover:bg-gray-100 text-[#15313D] px-8 py-4 rounded-full font-bold text-lg items-center gap-2">
            Ver el programa <ArrowRight className="w-5 h-5" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="py-24 bg-[#112732]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-6">
            <h2 className="text-4xl md:text-5xl font-bold max-w-3xl">Programas diseñados para <span className="text-[#65A5C0]">impacto real</span> en el mercado</h2>
            <Link to="/cursos" className="inline-flex items-center gap-2 text-[#FFC789] hover:text-white font-semibold shrink-0">Ver todos los cursos <ArrowRight className="w-4 h-4" aria-hidden /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cursos.slice(0, 3).map((c) => <TarjetaCurso key={c.id} curso={c} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
