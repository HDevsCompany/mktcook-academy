import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import { CarritoProvider } from "./context/Carrito";
import { router } from "./routes";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CarritoProvider>
      <RouterProvider router={router} />
    </CarritoProvider>
  </React.StrictMode>,
);
