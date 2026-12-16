export const site = {
  url: "https://koratex.vercel.app",
  name: "KORATEX",
  legalName: "KORATEX Mortero Seco, C.A.",
  rif: "J-30805882-3",
  slogan: "Tecnología para construir",
  phoneDisplay: "+58 414 330 6733",
  phoneHref: "tel:+584143306733",
  whatsapp: "584143306733",
  instagram: "https://www.instagram.com/koratexve/",
  instagramHandle: "@koratexve",
};

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const navLinks = [
  { href: "/#productos", id: "productos", label: "Productos" },
  { href: "/#sistema", id: "sistema", label: "Sistema" },
  { href: "/#calculadora", id: "calculadora", label: "Calculadora" },
  { href: "/#nosotros", id: "nosotros", label: "Nosotros" },
];
