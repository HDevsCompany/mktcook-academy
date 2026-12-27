// Datos de ejemplo. En la plataforma real vendrían del backend (API REST).

export type Categoria = "Fotografía" | "Branding" | "Diseño" | "Marketing";
export type Nivel = "Principiante" | "Intermedio" | "Avanzado";

export interface Modulo {
  titulo: string;
  descripcion: string;
  lecciones: number;
}

export interface Curso {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: Categoria;
  nivel: Nivel;
  semanas: number;
  alumnos: number;
  valoracion: number;
  precio: number;
  foto: string;
  aprenderas: string[];
  modulos: Modulo[];
}

export const CATEGORIAS: Categoria[] = ["Fotografía", "Branding", "Diseño", "Marketing"];
export const NIVELES: Nivel[] = ["Principiante", "Intermedio", "Avanzado"];

export const cursos: Curso[] = [
  {
    id: "fotografia",
    titulo: "Fotografía Gastronómica Profesional",
    descripcion: "Domina la técnica, iluminación y composición para crear imágenes que vendan productos alimenticios.",
    categoria: "Fotografía",
    nivel: "Intermedio",
    semanas: 8,
    alumnos: 234,
    valoracion: 4.9,
    precio: 499,
    foto: "photo-1758634553706-662cb7e38de4",
    aprenderas: ["Iluminación natural y de estudio", "Composición orientada a la venta", "Edición y entrega para redes y menús"],
    modulos: [
      { titulo: "Cámara y luz", descripcion: "Exposición, lentes y manejo de la luz sobre alimentos.", lecciones: 6 },
      { titulo: "Composición", descripcion: "Ángulos, encuadre y color para dirigir la mirada al producto.", lecciones: 5 },
      { titulo: "Edición y entrega", descripcion: "Revelado, retoque y formatos para cada canal.", lecciones: 5 },
    ],
  },
  {
    id: "branding",
    titulo: "Branding para Marcas de Alimentos",
    descripcion: "Construye identidades visuales poderosas que conecten emocionalmente con el consumidor.",
    categoria: "Branding",
    nivel: "Avanzado",
    semanas: 10,
    alumnos: 189,
    valoracion: 5,
    precio: 599,
    foto: "photo-1658863025658-4a259cc68fc9",
    aprenderas: ["Propuesta de valor y posicionamiento", "Nombre, voz y personalidad de marca", "Sistema visual y manual de marca"],
    modulos: [
      { titulo: "Fundamentos de marca", descripcion: "Propósito, valores y territorio de una marca de alimentos.", lecciones: 5 },
      { titulo: "Identidad verbal", descripcion: "Nombre, tono y mensajes que la gente recuerda.", lecciones: 5 },
      { titulo: "Identidad visual", descripcion: "Logotipo, color, tipografía y manual de uso.", lecciones: 7 },
    ],
  },
  {
    id: "packaging",
    titulo: "Estrategia de Packaging",
    descripcion: "Diseña empaques que destaquen en el punto de venta y comuniquen el valor de tu marca.",
    categoria: "Diseño",
    nivel: "Principiante",
    semanas: 6,
    alumnos: 312,
    valoracion: 4.8,
    precio: 399,
    foto: "photo-1663177239807-11d4d94a6d5f",
    aprenderas: ["El envase como vendedor silencioso", "Materiales y formatos", "Información nutricional y legal"],
    modulos: [
      { titulo: "El envase en el anaquel", descripcion: "Cómo decide el comprador en pocos segundos.", lecciones: 4 },
      { titulo: "Materiales y formatos", descripcion: "Costos, conservación y sostenibilidad.", lecciones: 4 },
      { titulo: "Diseño de etiqueta", descripcion: "Jerarquía visual, información nutricional y legal.", lecciones: 5 },
    ],
  },
  {
    id: "restaurantes",
    titulo: "Marketing para Grupos Restauranteros",
    descripcion: "Atrae comensales, mejora la recompra y haz crecer varias sedes con una sola estrategia.",
    categoria: "Marketing",
    nivel: "Intermedio",
    semanas: 6,
    alumnos: 158,
    valoracion: 4.8,
    precio: 399,
    foto: "photo-1755632540801-8eaf8eb22e1d",
    aprenderas: ["Captación de comensales", "Programas de recompra", "Coordinación entre sedes"],
    modulos: [
      { titulo: "Diagnóstico comercial", descripcion: "Público, competencia y horas de baja demanda.", lecciones: 4 },
      { titulo: "Captación y recompra", descripcion: "Campañas locales, reservas y fidelización.", lecciones: 6 },
      { titulo: "Crecimiento por sedes", descripcion: "Indicadores y campañas coordinadas.", lecciones: 4 },
    ],
  },
  {
    id: "direccion-de-arte",
    titulo: "Dirección de Arte y Estilismo",
    descripcion: "Crea imágenes irresistibles que abren el apetito y venden el producto antes de probarlo.",
    categoria: "Fotografía",
    nivel: "Avanzado",
    semanas: 4,
    alumnos: 121,
    valoracion: 4.9,
    precio: 249,
    foto: "photo-1723200295608-fa8efcee6781",
    aprenderas: ["Estilismo de alimentos", "Fondos, utilería y paleta", "Dirección de una sesión"],
    modulos: [
      { titulo: "Concepto visual", descripcion: "Referencias, paleta y narrativa de la imagen.", lecciones: 4 },
      { titulo: "Estilismo", descripcion: "Preparación del plato, utilería y texturas.", lecciones: 5 },
      { titulo: "La sesión", descripcion: "Plan de tomas y trabajo con el equipo.", lecciones: 3 },
    ],
  },
  {
    id: "diplomado",
    titulo: "Diplomado en Marketing de Marcas de Consumo",
    descripcion: "Domina el posicionamiento, la recompra y la construcción de marcas en la industria de alimentos.",
    categoria: "Marketing",
    nivel: "Avanzado",
    semanas: 12,
    alumnos: 97,
    valoracion: 4.9,
    precio: 899,
    foto: "photo-1677938778259-4434874390f5",
    aprenderas: [
      "Estrategias de posicionamiento en retail",
      "Construcción de una identidad de marca sólida",
      "Psicología del consumidor de alimentos",
      "Tácticas para asegurar la recompra",
    ],
    modulos: [
      { titulo: "Introducción al Marketing Culinario", descripcion: "El ecosistema de la industria alimentaria y los retos de las nuevas marcas.", lecciones: 4 },
      { titulo: "Psicología y Comportamiento del Consumidor", descripcion: "Por qué compramos lo que comemos y cómo influyen los sentidos.", lecciones: 6 },
      { titulo: "Branding Gastronómico e Identidad", descripcion: "Una marca memorable: nombre, voz, valores y territorio visual.", lecciones: 5 },
      { titulo: "Estrategia de Packaging Efectivo", descripcion: "Materiales, diseño e información nutricional y legal.", lecciones: 7 },
    ],
  },
  {
    id: "campanas",
    titulo: "Lanzamiento de Productos Alimenticios",
    descripcion: "Planifica y ejecuta el lanzamiento de un producto, desde la idea hasta el punto de venta.",
    categoria: "Marketing",
    nivel: "Principiante",
    semanas: 5,
    alumnos: 143,
    valoracion: 4.6,
    precio: 299,
    foto: "photo-1771285119294-7810ce89eaa5",
    aprenderas: ["Validación del producto", "Plan de lanzamiento", "Medición de resultados"],
    modulos: [
      { titulo: "Validación", descripcion: "Pruebas de concepto, sabor y precio.", lecciones: 4 },
      { titulo: "Plan de lanzamiento", descripcion: "Canales, calendario y presupuesto.", lecciones: 5 },
      { titulo: "Medición", descripcion: "Indicadores de venta y recompra.", lecciones: 3 },
    ],
  },
];

export const buscarCurso = (id?: string) => cursos.find((c) => c.id === id);

export const dinero = (monto: number) => `$${monto.toLocaleString("en-US")}`;
