import { ArrowLeft, ArrowRight, CheckCircle2, Info, ShoppingCart, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Foto } from "../components/Foto";
import { useCarrito } from "../context/Carrito";
import { dinero } from "../data/cursos";

export default function CarritoPage() {
  const { items, total, quitar, vaciar } = useCarrito();
  const [comprado, setComprado] = useState(false);

  if (comprado || items.length === 0) {
    const Icono = comprado ? CheckCircle2 : ShoppingCart;
    return (
      <div className="max-w-xl mx-auto px-4 py-28 text-center" role="status">
        <Icono className="w-14 h-14 mx-auto text-[#FFC789] mb-6" aria-hidden />
        <h1 className="text-4xl font-bold mb-4">{comprado ? "Compra simulada completada" : "Tu carrito está vacío"}</h1>
        <p className="text-[#C6C6C6] text-lg mb-8">{comprado ? "No se realizó ningún cobro ni se pidieron datos de pago." : "Agrega un curso para probar el proceso de compra."}</p>
        <Link to={comprado ? "/dashboard" : "/cursos"} className="inline-flex items-center gap-2 bg-[#FFC789] hover:bg-[#eaa861] text-[#4A2500] px-7 py-3.5 rounded-full font-bold">
          {comprado ? "Ir al panel del alumno" : "Ver cursos"} <ArrowRight className="w-5 h-5" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-10">Tu Carrito</h1>
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1">
          <ul className="border border-[#2F505E] rounded-3xl mkt-glass divide-y divide-[#2F505E]">
            {items.map((c) => (
              <li key={c.id} className="p-5 sm:p-7 flex gap-5 items-start">
                <Foto id={c.foto} alt="" ancho={300} className="w-24 h-20 sm:w-32 sm:h-24 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl sm:text-2xl font-bold leading-tight mb-1">{c.titulo}</h2>
                  <p className="text-[#9CCBE0] text-sm mb-3">{c.semanas} semanas, nivel {c.nivel.toLowerCase()}</p>
                  <p className="text-xl font-bold">{dinero(c.precio)}</p>
                </div>
                <button onClick={() => quitar(c.id)} aria-label={`Quitar ${c.titulo}`} className="p-2 text-[#C6C6C6] hover:text-[#FFC789]"><Trash2 className="w-5 h-5" /></button>
              </li>
            ))}
          </ul>
          <Link to="/cursos" className="mt-6 inline-flex items-center gap-2 text-[#C6C6C6] hover:text-white font-medium"><ArrowLeft className="w-4 h-4" aria-hidden />Seguir viendo cursos</Link>
        </div>

        <aside className="w-full lg:w-[380px] shrink-0 self-start border border-[#2F505E] rounded-3xl p-8 mkt-glass">
          <h2 className="text-2xl font-bold mb-6">Resumen</h2>
          <div className="flex justify-between items-end border-b border-[#2F505E] pb-6 mb-6">
            <span className="text-lg">Total</span><span className="text-4xl font-bold">{dinero(total)}</span>
          </div>
          <button onClick={() => { vaciar(); setComprado(true); }} className="w-full bg-[#FFC789] hover:bg-[#eaa861] text-[#4A2500] py-4 rounded-full font-bold text-lg transition-colors">Simular compra</button>
          <p className="mt-5 flex gap-2 text-sm text-[#C6C6C6]"><Info className="w-4 h-4 text-[#65A5C0] shrink-0 mt-0.5" aria-hidden />Es una demostración: no se realiza ningún cobro.</p>
        </aside>
      </div>
    </div>
  );
}
