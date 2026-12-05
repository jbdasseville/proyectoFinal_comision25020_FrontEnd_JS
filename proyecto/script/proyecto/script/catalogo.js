const CATALOGO_PRODUCTOS = [
  {
    id: 1,
    categoria: "Electrónica",
    nombre: "Smartphone Pro 128GB",
    precio: 450,
    imagen: "img/productos2/calular.jpg",
    alt: "Smartphone Pro 128GB"
  },
  {
    id: 2,
    categoria: "Audio",
    nombre: "Auriculares Inalámbricos ANC",
    precio: 95,
    imagen: "img/productos2/auriculares.jpg",
    alt: "Auriculares Inalámbricos ANC"
  },
  {
    id: 3,
    categoria: "Moda",
    nombre: "Camisa Estampada Casual",
    precio: 48,
    imagen: "img/productos/f7.jpg",
    alt: "Camisa Estampada Casual"
  },
  {
    id: 4,
    categoria: "Moda",
    nombre: "Camisa Manga Larga Combinada",
    precio: 54,
    imagen: "img/productos/f6.jpg",
    alt: "Camisa Manga Larga Combinada"
  },
  {
    id: 5,
    categoria: "Electrónica",
    nombre: "Tablet 10.5 Full HD",
    precio: 260,
    imagen: "img/productos2/tablet.jpg",
    alt: "Tablet 10.5 Full HD"
  },
  {
    id: 6,
    categoria: "Moda",
    nombre: "Bermuda Clásica de Algodón",
    precio: 42,
    imagen: "img/productos/n6.jpg",
    alt: "Bermuda Clásica de Algodón"
  },
  {
    id: 7,
    categoria: "Electrónica",
    nombre: "Mini Proyector Portátil LED",
    precio: 185,
    imagen: "img/productos2/proyector.jpg",
    alt: "Mini Proyector Portátil LED"
  },
  {
    id: 8,
    categoria: "Electrónica",
    nombre: "Tablet Edición Estudio 64GB",
    precio: 210,
    imagen: "img/productos2/tablet.jpg",
    alt: "Tablet Edición Estudio 64GB"
  }
];

function obtenerRutaImagen(rutaRelativaRaiz, esSubcarpetaPages = false) {
  return esSubcarpetaPages ? `../${rutaRelativaRaiz}` : rutaRelativaRaiz;
}
