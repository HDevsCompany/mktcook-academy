import { Calendar, CreditCard, FileText, Info, Lock, Mail, Phone, User, type LucideIcon } from "lucide-react";
import { useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { Link, useNavigate } from "react-router";
import { Logo } from "../components/Logo";

/*
 * Pantallas SOLO DEMOSTRATIVAS.
 * - Los campos no tienen "name" y el envío se cancela con preventDefault().
 * - Lo escrito no se guarda (ni en localStorage, ni en cookies) ni sale del navegador.
 * - Al enviar, el formulario se borra y se abre un panel con un alumno ficticio.
 */

const caja = "w-full bg-white/10 border border-white/30 rounded-2xl py-2.5 pl-11 pr-3 text-white placeholder:text-white/60 focus:outline-none focus:border-[#FFC789] focus:ring-1 focus:ring-[#FFC789] [color-scheme:dark]";

function Campo({ id, etiqueta, Icono, ...resto }: { id: string; etiqueta: string; Icono: LucideIcon } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold mb-1.5">{etiqueta}</label>
      <div className="relative">
        <Icono className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/70 pointer-events-none" aria-hidden />
        <input id={id} autoComplete="off" required className={caja} {...resto} />
      </div>
    </div>
  );
}

const ejemploRegistro: Record<string, string> = {
  nombre: "Juan", paterno: "Silva", materno: "Ejemplo", documento: "00000000", nacimiento: "2000-01-01",
  celular: "+51 900 000 000", correo: "alumno@example.com", clave: "demo-1234", confirmar: "demo-1234",
};
const ejemploLogin: Record<string, string> = { correo: "alumno@example.com", clave: "demo-1234" };

export default function Autenticacion({ modo }: { modo: "login" | "registro" }) {
  const esLogin = modo === "login";
  const formulario = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const navegar = useNavigate();

  const campo = (id: string) => formulario.current?.querySelector<HTMLInputElement>(`#${id}`);

  function rellenar() {
    Object.entries(esLogin ? ejemploLogin : ejemploRegistro).forEach(([id, valor]) => {
      const input = campo(id);
      if (input) input.value = valor;
    });
    const terminos = campo("terminos");
    if (terminos) terminos.checked = true;
    setError("");
  }

  function enviar(evento: FormEvent) {
    evento.preventDefault(); // no se envía nada a ningún servidor
    if (!esLogin && campo("clave")?.value !== campo("confirmar")?.value) {
      setError("Las contraseñas no coinciden.");
      campo("confirmar")?.focus();
      return;
    }
    formulario.current?.reset(); // se borra lo escrito
    navegar("/dashboard", { state: { demo: true } });
  }

  return (
    <div className="bg-gradient-to-br from-[#1d4150] to-[#15313D] px-4 py-10 lg:py-14">
      <div className={`max-w-7xl mx-auto rounded-3xl border border-[#65A5C0]/40 overflow-hidden flex flex-col shadow-2xl ${esLogin ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className="flex-1 bg-gradient-to-br from-[#1b3b48] via-[#2F505E] to-[#1b3b48] px-5 py-10 sm:px-10">
          <div className={`mx-auto ${esLogin ? "max-w-md" : "max-w-xl"}`}>
            <div className="text-center mb-6">
              <Logo grande />
              <h1 className="font-sans! text-lg mt-4 text-[#d8dee1]">{esLogin ? "Accede a tu cuenta de MKT Cook Academy" : "Completa tus datos para crear tu cuenta"}</h1>
            </div>

            <div className="flex gap-3 rounded-2xl border border-[#FFC789]/60 bg-[#FFC789]/10 p-4 mb-6 text-sm leading-relaxed">
              <Info className="w-5 h-5 text-[#FFC789] shrink-0" aria-hidden />
              <p>
                Formulario demostrativo: no guarda ni envía lo que escribas. No uses datos reales.{" "}
                <button type="button" onClick={rellenar} className="font-bold text-[#FFC789] underline">Rellenar con datos de ejemplo</button>
              </p>
            </div>

            <form key={modo} ref={formulario} onSubmit={enviar} autoComplete="off">
              {esLogin ? (
                <div className="space-y-4">
                  <Campo id="correo" etiqueta="Correo electrónico" Icono={Mail} type="email" placeholder="alumno@example.com" />
                  <Campo id="clave" etiqueta="Contraseña" Icono={Lock} type="password" placeholder="Cualquier texto" />
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-x-3 gap-y-4">
                    <Campo id="nombre" etiqueta="Nombre" Icono={User} placeholder="Tu nombre" />
                    <Campo id="paterno" etiqueta="Apellido Paterno" Icono={User} placeholder="Apellido" />
                    <Campo id="materno" etiqueta="Apellido Materno" Icono={User} placeholder="Apellido" />
                    <div>
                      <label htmlFor="tipo" className="block text-sm font-semibold mb-1.5">Tipo de Documento</label>
                      <div className="relative">
                        <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/70 pointer-events-none" aria-hidden />
                        <select id="tipo" className={`${caja} [&>option]:bg-[#15313D]`}><option>DNI</option><option>Carné de extranjería</option><option>Pasaporte</option></select>
                      </div>
                    </div>
                    <Campo id="documento" etiqueta="Número de Documento" Icono={CreditCard} placeholder="00000000" />
                    <Campo id="nacimiento" etiqueta="Fecha de Nacimiento" Icono={Calendar} type="date" />
                    <Campo id="celular" etiqueta="Celular" Icono={Phone} type="tel" placeholder="+51 900 000 000" />
                    <Campo id="correo" etiqueta="Correo" Icono={Mail} type="email" placeholder="alumno@example.com" />
                    <Campo id="clave" etiqueta="Contraseña" Icono={Lock} type="password" minLength={8} placeholder="Mín. 8 caracteres" autoComplete="new-password" />
                    <Campo id="confirmar" etiqueta="Confirmar" Icono={Lock} type="password" placeholder="Repite contraseña" autoComplete="new-password" onInput={() => setError("")} />
                  </div>
                  <label className="mt-5 flex items-center gap-2.5 text-sm font-medium">
                    <input id="terminos" type="checkbox" required className="w-4 h-4 accent-[#FFC789]" /> Acepto los términos (de ejemplo)
                  </label>
                </>
              )}
              {error && <p role="alert" className="mt-4 text-[#ffb4a8] font-semibold">{error}</p>}
              <button type="submit" className="mt-6 w-full py-3.5 rounded-2xl font-bold text-[#15313D] bg-gradient-to-r from-[#65A5C0] to-[#FFC789] hover:brightness-110 transition">
                {esLogin ? "Iniciar sesión" : "Crear cuenta"}
              </button>
            </form>

            {esLogin && <p className="mt-5 text-center text-sm text-[#d8dee1]">¿Quieres ver el otro lado? <Link to="/admin" className="text-[#FFC789] font-semibold underline">Entrar como administrador</Link></p>}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 px-6 py-12 bg-gradient-to-br from-[#2c566c] via-[#1f424f] to-[#4a4a47]">
          <h2 className="text-3xl font-bold">{esLogin ? "¿Aún no tienes cuenta?" : "¿Ya tienes cuenta?"}</h2>
          <p className="text-lg max-w-sm">{esLogin ? "Regístrate y comienza tu formación en marketing culinario" : "Accede con tus credenciales para continuar tu formación"}</p>
          <Link to={esLogin ? "/registro" : "/login"} onClick={() => setError("")} className="bg-white hover:bg-gray-100 text-[#15313D] font-semibold px-10 py-3.5 rounded-full">{esLogin ? "Registrarse" : "Iniciar sesión"}</Link>
        </div>
      </div>
    </div>
  );
}
