import { Link, useLocation } from "react-router";
import { LayoutDashboard, BookOpen, LogOut, PlayCircle, TrendingUp, Menu, X } from "lucide-react";
import { useState } from "react";
import { Foto } from "../components/Foto";
import { Logo } from "../components/Logo";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aviso, setAviso] = useState("");
  const vieneDelFormulario = useLocation().state?.demo === true;

  return (
    <div className="flex h-[calc(100dvh-2.25rem)] bg-[#15313D] font-sans overflow-hidden text-white">
      {/* SIDEBAR */}
      <aside className={`w-64 bg-[#0b1b22] border-r border-[#2F505E] flex flex-col fixed top-9 bottom-0 left-0 transform transition-transform duration-300 z-50 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:translate-x-0 shrink-0`}>
        <div className="h-20 flex items-center justify-between px-6 border-b border-[#2F505E]">
          <Link to="/"><Logo /></Link>
          <button className="md:hidden text-[#C6C6C6] hover:text-white" aria-label="Cerrar menú" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          <nav className="space-y-1 px-4">
            <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-[#2F505E]/40 text-[#FFC789] rounded-xl font-medium transition-colors">
              <LayoutDashboard className="w-5 h-5" /> Mi Panel
            </Link>
            <Link to="/cursos" className="flex items-center gap-3 px-4 py-3 text-[#C6C6C6] hover:text-white hover:bg-[#2F505E]/20 rounded-xl font-medium transition-colors">
              <BookOpen className="w-5 h-5 text-[#65A5C0]" /> Catálogo de Cursos
            </Link>
          </nav>
        </div>

        <div className="p-4 border-t border-[#2F505E]">
          <div className="flex items-center gap-3 mb-4 px-4">
            <div className="w-10 h-10 rounded-full bg-[#65A5C0] text-white flex items-center justify-center font-bold">
              JS
            </div>
            <div>
              <div className="text-sm font-bold">Juan Silva</div>
              <div className="text-xs text-[#C6C6C6]">Alumno de ejemplo</div>
            </div>
          </div>
          <Link to="/" className="flex items-center gap-3 px-4 py-2.5 w-full text-left text-[#C6C6C6] hover:text-red-400 hover:bg-red-400/10 rounded-xl font-medium transition-colors">
            <LogOut className="w-5 h-5" /> Cerrar sesión
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 shrink-0 flex items-center px-6 lg:px-8 border-b border-[#2F505E]/50 bg-[#15313D]/80 backdrop-blur z-40 md:hidden sticky top-0">
          <button className="text-[#C6C6C6] hover:text-white mr-4" aria-label="Abrir menú" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-serif text-xl font-bold tracking-tight text-white">Mi Panel</span>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          {(aviso || vieneDelFormulario) && (
            <p role="status" className="mb-6 rounded-2xl border border-[#FFC789]/60 bg-[#FFC789]/10 px-5 py-4">
              {aviso || "Acceso de demostración: lo que escribiste no se guardó ni se envió. Este panel muestra a un alumno ficticio."}
            </p>
          )}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-serif font-bold text-white mb-2">¡Hola, Juan!</h1>
              <p className="text-[#C6C6C6]">Continúa tu formación en marketing culinario.</p>
            </div>
            <div className="bg-[#2F505E]/30 border border-[#2F505E] rounded-xl px-4 py-3 flex items-center gap-4 mkt-glass">
              <TrendingUp className="w-8 h-8 text-[#FFC789]" />
              <div>
                <div className="text-xs text-[#C6C6C6] uppercase font-bold tracking-wider mb-1">Tu Progreso Global</div>
                <div className="text-xl font-bold text-white">38% completado</div>
              </div>
            </div>
          </div>

          <h2 className="text-xl font-serif font-bold text-white mb-6">Mis Cursos Activos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Curso Activo 1 */}
            <div className="bg-[#0b1b22] border border-[#2F505E] rounded-3xl p-6 mkt-glass shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFC789]/10 rounded-full blur-[40px] pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-full sm:w-40 h-32 rounded-xl overflow-hidden shrink-0 relative">
                  <Foto id="photo-1677938778259-4434874390f5" alt="" ancho={400} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <PlayCircle className="w-10 h-10 text-white/80" aria-hidden />
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="text-[#65A5C0] text-xs font-bold uppercase tracking-wider mb-2">Módulo 3: Branding e Identidad</div>
                  <h3 className="text-xl font-serif font-bold text-white mb-4 line-clamp-2">Diplomado en Marketing de Marcas de Consumo</h3>
                  
                  <div className="mt-auto">
                    <div className="flex justify-between text-sm mb-2 font-medium">
                      <span className="text-[#C6C6C6]">Progreso del curso</span>
                      <span className="text-[#FFC789]">60%</span>
                    </div>
                    <div className="w-full bg-[#2F505E] rounded-full h-2 overflow-hidden">
                      <div className="bg-[#FFC789] h-full rounded-full transition-all duration-1000 ease-out" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <button onClick={() => setAviso("La reproducción de lecciones no forma parte de esta demo.")} className="mt-6 w-full bg-[#2F505E] hover:bg-[#65A5C0] text-white py-3 rounded-xl font-semibold transition-colors">
                Continuar lección
              </button>
            </div>

            {/* Curso Activo 2 */}
            <div className="bg-[#0b1b22] border border-[#2F505E] rounded-3xl p-6 mkt-glass shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#65A5C0]/10 rounded-full blur-[40px] pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-full sm:w-40 h-32 rounded-xl overflow-hidden shrink-0 relative">
                  <Foto id="photo-1658863025658-4a259cc68fc9" alt="" ancho={400} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <PlayCircle className="w-10 h-10 text-white/80" aria-hidden />
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="text-[#65A5C0] text-xs font-bold uppercase tracking-wider mb-2">Módulo 1: Fundamentos de marca</div>
                  <h3 className="text-xl font-serif font-bold text-white mb-4 line-clamp-2">Branding para Marcas de Alimentos</h3>
                  
                  <div className="mt-auto">
                    <div className="flex justify-between text-sm mb-2 font-medium">
                      <span className="text-[#C6C6C6]">Progreso del curso</span>
                      <span className="text-[#65A5C0]">15%</span>
                    </div>
                    <div className="w-full bg-[#2F505E] rounded-full h-2 overflow-hidden">
                      <div className="bg-[#65A5C0] h-full rounded-full transition-all duration-1000 ease-out" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <button onClick={() => setAviso("La reproducción de lecciones no forma parte de esta demo.")} className="mt-6 w-full bg-[#2F505E] hover:bg-[#65A5C0] text-white py-3 rounded-xl font-semibold transition-colors">
                Continuar lección
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
