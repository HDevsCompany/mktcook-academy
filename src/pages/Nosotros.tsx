import { TrendingUp, Target, Eye } from "lucide-react";
import { Foto } from "../components/Foto";

const expertos = [
  { nombre: "Ana Martínez", rol: "Directora de Estrategia", detalle: "Marcas de consumo", foto: "photo-1534528741775-53994a69daeb", forma: "rounded-3xl" },
  { nombre: "Carlos Ruiz", rol: "Director Creativo", detalle: "Fotografía publicitaria", foto: "photo-1531427186611-ecfd6d936c79", forma: "rounded-3xl lg:translate-y-10" },
  { nombre: "Chef Patricia López", rol: "Instructora Principal", detalle: "Artes culinarias", foto: "photo-1758522487635-3accb3a6ab46", forma: "rounded-3xl rounded-tr-[7rem]" },
  { nombre: "Miguel Hernández", rol: "Especialista en Marketing", detalle: "Lanzamiento de productos", foto: "photo-1507003211169-0a1dd7228f2d", forma: "rounded-3xl rounded-br-[5rem] lg:translate-y-10" },
];

export default function Nosotros() {
  return (
    <div className="w-full bg-[#15313D] ">
      {/* HERO NOSOTROS */}
      <section className="relative py-20 md:py-28 overflow-hidden border-b border-[#2F505E]/30">
        <div className="absolute inset-0 mkt-floating-pattern z-0 opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[#2F505E]/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
            Formando expertos en <span className="text-[#FFC789]">Marketing Culinario</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#C6C6C6] font-light leading-relaxed">
            Conectamos estrategia, creatividad y conocimiento del consumidor para transformar marcas de alimentos.
          </p>
        </div>
      </section>

      {/* EQUIPO */}
      <section className="pt-20 pb-28 bg-gradient-to-b from-[#1d3f4c] via-[#2F505E] to-[#15313D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-5 py-2 rounded-full border border-[#65A5C0]/60 bg-[#15313D]/60 text-[#9CCBE0] text-sm font-semibold mb-6">Conoce al equipo</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-5">Nuestro Equipo de Expertos</h2>
            <p className="text-[#d8dee1] text-lg md:text-xl max-w-2xl mx-auto">Perfiles ficticios creados para esta demo</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertos.map((e, i) => (
              <article key={e.nombre} className={`relative h-[420px] overflow-hidden border border-[#65A5C0]/40 group ${e.forma}`}>
                <Foto id={e.foto} alt="" ancho={600} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15313D] via-[#15313D]/40 to-[#15313D]/20" />
                <span aria-hidden className="absolute top-5 left-5 w-8 h-8 rounded-lg bg-gradient-to-br from-[#65A5C0] to-[#FFC789] text-[#15313D] font-bold flex items-center justify-center">{i + 1}</span>
                <div className="absolute bottom-7 left-6 right-6">
                  <div className="w-16 h-1 bg-gradient-to-r from-[#65A5C0] to-[#FFC789] mb-4" />
                  <h3 className="text-2xl font-bold">{e.nombre}</h3>
                  <p className="text-[#9CCBE0] font-semibold text-sm mt-1">{e.rol}</p>
                  <p className="text-sm mt-1">{e.detalle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MISIÓN / VISIÓN / METAS */}
      <section className="py-24 bg-[#0F242C] border-b border-[#2F505E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-[#15313D]/50 p-10 rounded-3xl border border-[#2F505E]/30 hover:bg-[#15313D] hover:border-[#65A5C0]/50 transition-colors mkt-glass">
              <div className="w-14 h-14 bg-[#2F505E] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-[#FFC789]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Nuestra Misión</h3>
              <p className="text-[#C6C6C6] leading-relaxed font-light">
                Formar profesionales capaces de construir, posicionar y escalar marcas dentro de la industria alimentaria.
              </p>
            </div>

            <div className="bg-[#15313D]/50 p-10 rounded-3xl border border-[#2F505E]/30 hover:bg-[#15313D] hover:border-[#65A5C0]/50 transition-colors mkt-glass">
              <div className="w-14 h-14 bg-[#2F505E] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-[#65A5C0]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Nuestra Visión</h3>
              <p className="text-[#C6C6C6] leading-relaxed font-light">
                Ser la plataforma líder en educación de marketing culinario en el mundo hispano, marcando el estándar de la industria.
              </p>
            </div>

            <div className="bg-[#15313D]/50 p-10 rounded-3xl border border-[#2F505E]/30 hover:bg-[#15313D] hover:border-[#65A5C0]/50 transition-colors mkt-glass">
              <div className="w-14 h-14 bg-[#2F505E] rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-[#FFC789]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Nuestras Metas</h3>
              <p className="text-[#C6C6C6] leading-relaxed font-light">
                Impulsar marcas, mejorar la recompra y transformar productos en referentes del mercado gastronómico.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 mkt-floating-pattern z-0 opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                Conoce nuestra <span className="mkt-gradient-text">historia</span>
              </h2>
              <p className="text-[#C6C6C6] text-lg leading-relaxed mb-8 font-light">
                Descubre cómo nació MKTCook Academy y nuestra misión de transformar la industria alimentaria a través del marketing estratégico. Vimos una brecha entre la calidad del producto y cómo se vendía. Decidimos cerrar esa brecha.
              </p>
            </div>
            
            <div className="relative rounded-3xl overflow-hidden aspect-video border border-[#2F505E] bg-[#0b1b22] group shadow-2xl">
              <Foto id="photo-1723200295608-fa8efcee6781" alt="" ancho={1200} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN INFERIOR: EVENTOS / TALLERES */}
      <section className="py-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full">
          <div className="relative h-[280px] lg:h-[400px] overflow-hidden group">
            <Foto id="photo-1772471586695-f3bf3074250b" alt="" ancho={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-[#15313D]/40 group-hover:bg-[#15313D]/20 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-3xl font-serif font-bold text-white tracking-widest uppercase text-shadow-lg">Eventos</h3>
            </div>
          </div>
          <div className="relative h-[280px] lg:h-[400px] overflow-hidden group">
            <Foto id="photo-1758634553706-662cb7e38de4" alt="" ancho={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-[#4A2500]/40 group-hover:bg-[#4A2500]/20 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-3xl font-serif font-bold text-white tracking-widest uppercase text-shadow-lg">Experiencias</h3>
            </div>
          </div>
          <div className="relative h-[280px] lg:h-[400px] overflow-hidden group">
            <Foto id="photo-1599599429032-bc4c3fc132bc" alt="" ancho={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-[#2F505E]/40 group-hover:bg-[#2F505E]/20 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-3xl font-serif font-bold text-white tracking-widest uppercase text-shadow-lg">Talleres</h3>
            </div>
          </div>
          <div className="relative h-[280px] lg:h-[400px] overflow-hidden group">
            <Foto id="photo-1723200295608-fa8efcee6781" alt="" ancho={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-[#65A5C0]/40 group-hover:bg-[#65A5C0]/20 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-3xl font-serif font-bold text-white tracking-widest uppercase text-shadow-lg">Networking</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
