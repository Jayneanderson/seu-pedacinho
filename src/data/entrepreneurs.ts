export interface ENTREPRENEUR {
  id: number;
  name: string;
  category: string;
  city: string;
  description: string;
  contact: {
    whatsapp?: string;
    instagram?: string;
  };
  image: string;
  urlLogo?: string;
  tags: string[];
  isFeatured: boolean;
  createdAt: string;
}

export const ENTREPRENEURS: ENTREPRENEUR[] = [
  {
    id: 1,
    name: "Ivanjr - Consultoria em TI",
    description: "Consultoria em Redes de Computadores",
    category: "Tecnologia",
    city: "Santo Amaro",
    contact: {
      instagram: "ivannjr__",
    },
    urlLogo: "./entrepreneurs/ivanjr-consultoria.jpeg",
    image: "./entrepreneurs/ivanjr-consultoria.jpeg",
    isFeatured: false,
    tags: ["Redes", "Consultoria", "TI"],
    createdAt: "2025-05-01T00:00:00.000Z",
  },
  {
    id: 2,
    name: "Deise Cristina",
    description: "Escritora com experiência em fantasia",
    category: "Literatura",
    city: "Cachoeira",
    contact: {
      instagram: "deisecristtina.esc",
    },
    urlLogo: "./entrepreneurs/deise-cristina-logo.jpg",
    image: "./entrepreneurs/deise-cristina-logo.jpg",
    isFeatured: false,
    tags: [
      "Fantasia",
      "Escritora",
      "Literatura",
      "opa",
      "ata",
      "op1",
      "one",
      "two",
    ],
    createdAt: "2025-05-01T00:00:00.000Z",
  },
];
