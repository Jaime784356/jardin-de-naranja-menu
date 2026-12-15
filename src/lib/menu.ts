import entrantesImage from "@/assets/entrantes.jpg.asset.json";
import principalesImage from "@/assets/principales.jpg.asset.json";
import carnesImage from "@/assets/carnes.jpg.asset.json";
import pescadosImage from "@/assets/pescados.jpg.asset.json";
import postresImage from "@/assets/postres.jpg.asset.json";
import bebidasImage from "@/assets/bebidas.jpg.asset.json";

export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  detail?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  image: { url: string; alt: string };
  items: MenuItem[];
  notes?: { label: string; text: string }[];
};

export const menu: MenuSection[] = [
  {
    id: "entrantes",
    title: "Entrantes",
    image: { url: entrantesImage.url, alt: "Croquetas, bravas y ensalada mediterránea" },
    items: [
      {
        name: "Ensalada Mediterránea",
        price: "8,50 €",
        description: "Mezcla de lechugas, tomate, queso feta y vinagreta de naranja.",
      },
      {
        name: "Croquetas caseras de jamón",
        price: "9,50 €",
        description: "Suaves por dentro, crujientes por fuera.",
      },
      {
        name: "Bravas con salsa de la casa",
        price: "8,00 €",
        description: "Patatas doradas con nuestra salsa especial.",
      },
      {
        name: "Tabla de ibéricos",
        price: "14,00 €",
        description: "Selección de embutidos curados.",
      },
    ],
  },
  {
    id: "principales",
    title: "Platos Principales",
    image: { url: principalesImage.url, alt: "Risotto de setas y parmesano" },
    items: [
      {
        name: "Risotto de setas y parmesano",
        price: "15,50 €",
        description: "Arroz cremoso con setas y queso parmesano.",
      },
      {
        name: "Pasta carbonara",
        price: "14,50 €",
        description: "Pasta con salsa cremosa, panceta y huevo.",
      },
      {
        name: "Lasaña de carne",
        price: "14,00 €",
        description: "Capas de pasta con carne y bechamel.",
      },
      {
        name: "Wok de verduras con pollo",
        price: "13,50 €",
        description: "Salteado ligero con verduras frescas y pollo.",
      },
      {
        name: "Bacalao a la vizcaína",
        price: "17,00 €",
        description: "Tradicional plato con salsa de pimientos.",
      },
      {
        name: "Salmón al horno con salsa cítrica",
        price: "18,00 €",
        description: "Salmón jugoso con una suave salsa de naranja.",
      },
    ],
  },
  {
    id: "carnes",
    title: "Carnes",
    image: { url: carnesImage.url, alt: "Entrecot de ternera a la parrilla" },
    items: [
      {
        name: "Entrecot de ternera a la parrilla",
        price: "20,00 €",
        description: "Carne jugosa con un punto perfecto.",
      },
      {
        name: "Solomillo de cerdo con salsa de frutos rojos",
        price: "18,50 €",
        description: "Tierna carne con una salsa afrutada.",
      },
      {
        name: "Pechuga de pollo al horno",
        price: "15,00 €",
        description: "Pollo especiado y al horno.",
      },
      {
        name: "Chuletas de cordero",
        price: "19,50 €",
        description: "Tiernas y con hierbas aromáticas.",
      },
      {
        name: "Carrilleras en salsa vino tinto",
        price: "17,50 €",
        description: "Carrilleras melosas con reducción de vino.",
      },
    ],
  },
  {
    id: "pescados",
    title: "Pescados",
    image: { url: pescadosImage.url, alt: "Salmón al horno con salsa de naranja" },
    items: [
      {
        name: "Merluza a la plancha con verduras",
        price: "17,50 €",
        description: "Merluza fresca con verduras salteadas.",
      },
      { name: "Lubina al horno", price: "19,00 €", description: "Lubina con hierbas aromáticas." },
      {
        name: "Bacalao en tempura con alioli",
        price: "18,50 €",
        description: "Bacalao crujiente con alioli suave.",
      },
      {
        name: "Calamares a la romana",
        price: "16,50 €",
        description: "Calamares tiernos con rebozado ligero.",
      },
      {
        name: "Salmón con salsa de naranja",
        price: "18,00 €",
        description: "Salmón con una salsa cítrica y dulce.",
      },
    ],
  },
  {
    id: "postres",
    title: "Postres",
    image: { url: postresImage.url, alt: "Tarta de naranja y cheesecake" },
    items: [
      {
        name: "Tarta de naranja",
        price: "6,50 €",
        description: "Suave tarta con intenso sabor a naranja.",
      },
      { name: "Mousse de chocolate", price: "6,50 €", description: "Ligera y cremosa." },
      {
        name: "Panna cotta con frutos rojos",
        price: "6,00 €",
        description: "Postre italiano con salsa de frutos rojos.",
      },
      {
        name: "Helado artesanal (varios sabores)",
        price: "5,50 €",
        description: "Helado casero con ingredientes naturales.",
      },
      { name: "Flan de la casa", price: "5,50 €", description: "Clásico y delicioso." },
      {
        name: "Cheesecake con mermelada de naranja",
        price: "6,50 €",
        description: "Tarta de queso con mermelada casera.",
      },
    ],
  },
  {
    id: "bebidas",
    title: "Bebidas",
    image: { url: bebidasImage.url, alt: "Sangría con naranja y café" },
    items: [
      { name: "Agua mineral", price: "2,00 €" },
      {
        name: "Refrescos",
        price: "2,50 €",
        detail: "Coca-Cola, Coca-Cola Zero, Fanta, Sprite, Nestea",
      },
      { name: "Cervezas", price: "3,00 €", detail: "Estrella Galicia, Mahou" },
      { name: "Vino de la casa", price: "3,00 €", detail: "tinto, blanco o rosado" },
      { name: "Sangría", price: "3,50 €" },
      { name: "Café o infusión", price: "1,50 €" },
    ],
    notes: [
      {
        label: "Refrescos",
        text: "disfruta de opciones clásicas como Coca-Cola, Fanta, Sprite o Nestea.",
      },
      {
        label: "Cafés",
        text: "elige entre café solo, cortado, con leche, café americano o descafeinado.",
      },
    ],
  },
];
