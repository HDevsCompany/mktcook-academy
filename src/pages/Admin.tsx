import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Users, DollarSign, BookOpen, TrendingUp, Database, LogOut } from "lucide-react";
import { Link } from "react-router";
import { Logo } from "../components/Logo";

const dataIngresos = [
  { name: "Ene", ingresos: 4000 },
  { name: "Feb", ingresos: 5500 },
  { name: "Mar", ingresos: 7200 },
  { name: "Abr", ingresos: 6800 },
  { name: "May", ingresos: 8900 },
  { name: "Jun", ingresos: 10500 },
];

const dataAlumnos = [
  { name: "Lun", alumnos: 12 },
  { name: "Mar", alumnos: 19 },
  { name: "Mie", alumnos: 15 },
  { name: "Jue", alumnos: 22 },
  { name: "Vie", alumnos: 25 },
  { name: "Sab", alumnos: 30 },
  { name: "Dom", alumnos: 28 },
];

export default function Admin() {
  return (
    <div className="flex h-[calc(100dvh-2.25rem)] bg-[#0b1b22] font-sans text-white overflow-hidden">
      {/* ADMIN SIDEBAR */}
      <aside className="w-64 bg-[#15313D] border-r border-[#2F505E] flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-6 border-b border-[#2F505E]">
          <Link to="/"><Logo /></Link>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 bg-[#FFC789] text-[#15313D] rounded-xl font-bold transition-colors shadow-lg">
            <TrendingUp className="w-5 h-5" /> Métricas
          </Link>
        </div>
        <div className="p-4 border-t border-[#2F505E]">
          <Link to="/" className="flex items-center gap-3 px-4 py-2.5 w-full text-left text-[#C6C6C6] hover:text-red-400 hover:bg-red-400/10 rounded-xl font-medium transition-colors">
            <LogOut className="w-5 h-5" /> Salir del Admin
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-20 shrink-0 flex items-center justify-between px-5 sm:px-8 border-b border-[#2F505E] bg-[#15313D]/50 backdrop-blur sticky top-0 z-40">
          <h1 className="text-2xl font-serif font-bold text-white">Panel de administración</h1>
          <div className="flex items-center gap-4">
            <Link to="/" className="md:hidden text-sm font-semibold text-[#FFC789]">Salir</Link>
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-white">Administrador</div>
              <div className="text-xs text-[#65A5C0]">admin@example.com</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#2F505E] flex items-center justify-center border-2 border-[#FFC789]">
              <Database className="w-5 h-5 text-[#FFC789]" />
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">
          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#15313D] border border-[#2F505E] rounded-2xl p-6 mkt-glass shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#2F505E] flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#FFC789]" />
                </div>
                <span className="text-[#65A5C0] text-sm font-bold bg-[#65A5C0]/20 px-2 py-1 rounded-lg">+12.5%</span>
              </div>
              <div className="text-[#C6C6C6] text-sm font-semibold uppercase tracking-wider mb-1">Ingresos Totales</div>
              <div className="text-3xl font-bold text-white">$42,900</div>
            </div>

            <div className="bg-[#15313D] border border-[#2F505E] rounded-2xl p-6 mkt-glass shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#2F505E] flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#65A5C0]" />
                </div>
                <span className="text-[#65A5C0] text-sm font-bold bg-[#65A5C0]/20 px-2 py-1 rounded-lg">+8.2%</span>
              </div>
              <div className="text-[#C6C6C6] text-sm font-semibold uppercase tracking-wider mb-1">Alumnos Activos</div>
              <div className="text-3xl font-bold text-white">1,248</div>
            </div>

            <div className="bg-[#15313D] border border-[#2F505E] rounded-2xl p-6 mkt-glass shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#2F505E] flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#FFC789]" />
                </div>
                <span className="text-[#C6C6C6] text-sm font-bold bg-[#2F505E]/50 px-2 py-1 rounded-lg">Estable</span>
              </div>
              <div className="text-[#C6C6C6] text-sm font-semibold uppercase tracking-wider mb-1">Cursos Publicados</div>
              <div className="text-3xl font-bold text-white">7</div>
            </div>

            <div className="bg-[#15313D] border border-[#2F505E] rounded-2xl p-6 mkt-glass shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#2F505E] flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#65A5C0]" />
                </div>
                <span className="text-[#65A5C0] text-sm font-bold bg-[#65A5C0]/20 px-2 py-1 rounded-lg">+5.4%</span>
              </div>
              <div className="text-[#C6C6C6] text-sm font-semibold uppercase tracking-wider mb-1">Tasa Completitud</div>
              <div className="text-3xl font-bold text-white">68%</div>
            </div>
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-[#15313D] border border-[#2F505E] rounded-3xl p-6 mkt-glass shadow-xl">
              <h3 className="text-xl font-serif font-bold text-white mb-6">Evolución de Ingresos</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dataIngresos}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2F505E" vertical={false} />
                    <XAxis dataKey="name" stroke="#C6C6C6" tick={{fill: '#C6C6C6'}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#C6C6C6" tick={{fill: '#C6C6C6'}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                    <Tooltip 
                      cursor={{fill: '#2F505E', opacity: 0.4}}
                      contentStyle={{backgroundColor: '#0b1b22', borderColor: '#65A5C0', borderRadius: '12px', color: '#fff'}}
                      itemStyle={{color: '#FFC789', fontWeight: 'bold'}}
                    />
                    <Bar dataKey="ingresos" fill="#FFC789" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#15313D] border border-[#2F505E] rounded-3xl p-6 mkt-glass shadow-xl">
              <h3 className="text-xl font-serif font-bold text-white mb-6">Nuevos Alumnos (Última semana)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dataAlumnos}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2F505E" vertical={false} />
                    <XAxis dataKey="name" stroke="#C6C6C6" tick={{fill: '#C6C6C6'}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#C6C6C6" tick={{fill: '#C6C6C6'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#0b1b22', borderColor: '#65A5C0', borderRadius: '12px', color: '#fff'}}
                      itemStyle={{color: '#65A5C0', fontWeight: 'bold'}}
                    />
                    <Line type="monotone" dataKey="alumnos" stroke="#65A5C0" strokeWidth={4} dot={{fill: '#0b1b22', stroke: '#65A5C0', strokeWidth: 2, r: 6}} activeDot={{r: 8, fill: '#FFC789', stroke: '#FFC789'}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* TABLA RECIENTES */}
          <div className="bg-[#15313D] border border-[#2F505E] rounded-3xl p-6 mkt-glass shadow-xl overflow-x-auto">
            <h3 className="text-xl font-serif font-bold text-white mb-6">Últimas Inscripciones</h3>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#2F505E] text-[#65A5C0] text-sm uppercase tracking-wider font-bold">
                  <th className="pb-4 pl-4">Alumno</th>
                  <th className="pb-4">Curso</th>
                  <th className="pb-4">Fecha</th>
                  <th className="pb-4">Estado Pago</th>
                  <th className="pb-4">Monto</th>
                </tr>
              </thead>
              <tbody className="text-[#C6C6C6] text-sm">
                <tr className="border-b border-[#2F505E]/50 hover:bg-[#2F505E]/20 transition-colors">
                  <td className="py-4 pl-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FFC789] text-[#15313D] flex items-center justify-center font-bold">MR</div>
                    <span className="text-white font-medium">María Rodríguez</span>
                  </td>
                  <td className="py-4">Diplomado en Marketing de Marcas de Consumo</td>
                  <td className="py-4">Hoy, 10:24 AM</td>
                  <td className="py-4"><span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">Completado</span></td>
                  <td className="py-4 font-bold text-white">$899.00</td>
                </tr>
                <tr className="border-b border-[#2F505E]/50 hover:bg-[#2F505E]/20 transition-colors">
                  <td className="py-4 pl-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#65A5C0] text-white flex items-center justify-center font-bold">CG</div>
                    <span className="text-white font-medium">Carlos Gómez</span>
                  </td>
                  <td className="py-4">Branding para Marcas de Alimentos</td>
                  <td className="py-4">Ayer, 04:15 PM</td>
                  <td className="py-4"><span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">Completado</span></td>
                  <td className="py-4 font-bold text-white">$599.00</td>
                </tr>
                <tr className="hover:bg-[#2F505E]/20 transition-colors">
                  <td className="py-4 pl-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4A2500] text-white flex items-center justify-center font-bold">AL</div>
                    <span className="text-white font-medium">Ana López</span>
                  </td>
                  <td className="py-4">Dirección de Arte y Estilismo</td>
                  <td className="py-4">12 Abr, 09:30 AM</td>
                  <td className="py-4"><span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-bold border border-yellow-500/30">Pendiente</span></td>
                  <td className="py-4 font-bold text-white">$249.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
