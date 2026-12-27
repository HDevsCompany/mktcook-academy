# MKT Cook Academy: frontend (demo de portafolio)

Interfaz de una plataforma de cursos de marketing culinario, desarrollada como parte de una práctica preprofesional de Ingeniería de Sistemas (2026).

> **Demo de portafolio, con datos de ejemplo.** Los cursos, precios, personas y cifras son ficticios. No hay ventas ni cobros.

## Qué incluye

- Portada, página Nosotros, catálogo con filtros por tema y nivel, y detalle de cada curso
- Carrito y compra simulada
- Registro e inicio de sesión **demostrativos**
- Panel del alumno y panel de administración con gráficos
- Diseño adaptable a celular y computadora

## Mi rol

Desarrollo del frontend. El backend de la plataforma original no forma parte de este repositorio; aquí se reemplaza por datos de ejemplo.

## Tecnologías

React 18, TypeScript, Vite, Tailwind CSS 4, React Router 7, Motion (animaciones), Recharts (gráficos) y Lucide (íconos). El diseño partió de un prototipo en Figma Make.

## Cómo ejecutarlo

Requiere Node.js 20.19 o superior.

```bash
npm install
npm run dev
```

Luego abre http://localhost:5173. Para generar la versión publicable: `npm run build` (queda en `dist/`).

## Estructura

```
src/
  data/cursos.ts     Datos de ejemplo de los cursos
  context/           Carrito (solo en memoria)
  components/        Piezas compartidas: aviso, menú, tarjeta de curso
  pages/             Una pantalla por archivo
  routes.tsx         Qué dirección muestra qué pantalla
```

## Privacidad

Los formularios no guardan ni envían lo que se escribe. Además, la versión publicada incluye una política de seguridad (`connect-src 'none'; form-action 'none'`, en `vite.config.ts`) con la que el navegador bloquea los envíos de datos.

## Créditos

Fotografías de [Unsplash](https://unsplash.com). Las marcas mencionadas pertenecen a sus titulares.
