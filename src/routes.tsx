import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/MainLayout";
import { RootLayout } from "./components/RootLayout";
import Autenticacion from "./pages/Autenticacion";
import CarritoPage from "./pages/CarritoPage";
import Catalogo from "./pages/Catalogo";
import Dashboard from "./pages/Dashboard";
import DetalleCurso from "./pages/DetalleCurso";
import Home from "./pages/Home";
import NoEncontrada from "./pages/NoEncontrada";
import Nosotros from "./pages/Nosotros";

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: () => null,
    children: [
      {
        path: "/",
        Component: MainLayout,
        children: [
          { index: true, Component: Home },
          { path: "nosotros", Component: Nosotros },
          { path: "cursos", Component: Catalogo },
          { path: "cursos/:id", Component: DetalleCurso },
          { path: "carrito", Component: CarritoPage },
          { path: "login", element: <Autenticacion modo="login" /> },
          { path: "registro", element: <Autenticacion modo="registro" /> },
          { path: "*", Component: NoEncontrada },
        ],
      },
      { path: "/dashboard", Component: Dashboard },
      // El panel de administración usa gráficos (pesados): se descarga solo al entrar
      { path: "/admin", lazy: async () => ({ Component: (await import("./pages/Admin")).default }) },
    ],
  },
]);
