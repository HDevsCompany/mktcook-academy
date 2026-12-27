import { Link } from "react-router";

export default function NoEncontrada() {
  return (
    <div className="max-w-xl mx-auto px-4 py-28 text-center">
      <h1 className="text-5xl font-bold mb-4">Página no encontrada</h1>
      <p className="text-[#C6C6C6] text-lg mb-8">La dirección no existe en esta demo.</p>
      <Link to="/" className="inline-block bg-[#FFC789] hover:bg-[#eaa861] text-[#4A2500] px-7 py-3.5 rounded-full font-bold">Volver al inicio</Link>
    </div>
  );
}
