export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "corte",
    name: "Corte masculino",
    category: "Cabelo",
    description: "Consulte estilos, técnica e disponibilidade.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "barba",
    name: "Barba",
    category: "Barba",
    description: "Consulte as opções de acabamento e o atendimento de barba.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
