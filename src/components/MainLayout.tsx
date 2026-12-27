import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { useCarrito } from "../context/Carrito";
import { Logo } from "./Logo";

const enlaces = [
  { a: "/", texto: "Inicio" },
  { a: "/nosotros", texto: "Nosotros" },
  { a: "/cursos", texto: "Cursos" },
];

function BotonCarrito() {
  const { items } = useCarrito();
  return (
    <Link to="/carrito" aria-label={`Carrito, ${items.length} cursos`} className="relative p-2 text-[#C6C6C6] hover:text-white transition-colors">
      <ShoppingCart className="w-5 h-5" />
      {items.length > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-[#FFC789] text-[#4A2500] text-[11px] font-bold flex items-center justify-center">
          {items.length}
        </span>
      )}
    </Link>
  );
}

export function MainLayout() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <div className="min-h-screen bg-[#15313D] text-white flex flex-col font-sans">
      <header className="sticky top-9 z-50 bg-[#15313D] border-b border-[#2F505E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" onClick={cerrar}><Logo /></Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Principal">
            {enlaces.map(({ a, texto }) => (
              <NavLink key={a} to={a} end={a === "/"} className={({ isActive }) => `text-sm font-semibold py-1 border-b-2 transition-colors ${isActive ? "text-white border-[#FFC789]" : "text-[#C6C6C6] border-transparent hover:text-white"}`}>
                {texto}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <BotonCarrito />
            <Link to="/login" className="text-sm font-semibold text-[#C6C6C6] hover:text-white transition-colors">Iniciar sesión</Link>
            <Link to="/registro" className="bg-[#FFC789] hover:bg-[#eaa861] text-[#4A2500] px-6 py-2.5 rounded-full font-semibold text-sm transition-colors">Registrarse</Link>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <BotonCarrito />
            <button className="p-2" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
              {abierto ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {abierto && (
          <nav className="md:hidden border-t border-[#2F505E] p-4 flex flex-col gap-1" aria-label="Menú móvil">
            {[...enlaces, { a: "/login", texto: "Iniciar sesión" }].map(({ a, texto }) => (
              <Link key={a} to={a} onClick={cerrar} className="p-3 font-medium rounded-lg hover:bg-[#2F505E]/50">{texto}</Link>
            ))}
            <Link to="/registro" onClick={cerrar} className="mt-2 p-3 rounded-full bg-[#FFC789] text-[#4A2500] font-bold text-center">Registrarse</Link>
          </nav>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-[#0b1b22] border-t border-[#2F505E] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-sm text-[#C6C6C6]">
            <div className="md:col-span-2 max-w-md">
              <Logo />
              <p className="mt-5 leading-relaxed">
                Frontend desarrollado como parte de una práctica preprofesional. Los cursos, precios, personas y cifras son de ejemplo; no se venden cursos aquí.
              </p>
            </div>
            <div>
              <h2 className="font-bold text-white text-lg mb-4">Programas</h2>
              <ul className="space-y-3">
                <li><Link to="/cursos/diplomado" className="hover:text-[#FFC789]">Marcas de Consumo</Link></li>
                <li><Link to="/cursos/branding" className="hover:text-[#FFC789]">Branding</Link></li>
                <li><Link to="/cursos/packaging" className="hover:text-[#FFC789]">Packaging</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="font-bold text-white text-lg mb-4">Explora la demo</h2>
              <ul className="space-y-3">
                <li><Link to="/dashboard" className="hover:text-[#FFC789]">Panel del alumno</Link></li>
                <li><Link to="/admin" className="hover:text-[#FFC789]">Panel de administración</Link></li>
              </ul>
            </div>
          </div>
          <p className="border-t border-[#2F505E]/50 pt-6 text-xs text-[#65A5C0]">
            Demo de portafolio. Fotografías de <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="underline">Unsplash</a>.
          </p>
        </div>
      </footer>
    </div>
  );
}
