/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Germano’s Barbearia",
  brand: "Germano’s",
  label: "Barbearia",
  theme: "germano",
  headline: "Clássico no detalhe.",
  subtitle:
    "Cabelo e barba: escolha seu estilo e consulte a disponibilidade na barbearia.",
  cta: "Consultar telefone (a confirmar)",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99949-9323 (a confirmar)",
  number: "5551999499323",
  whatsapp: false,
  address: "Av. General Flores da Cunha, 903 (sala a confirmar)",
  district: "Centro",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Barbearia masculina em Cachoeirinha. As fontes públicas descrevem atendimento de corte de cabelo e barba.",
  photo: "Detalhe de barba sendo aparada, fotografia conceitual.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Cortes", "Consulte opções de corte masculino."],
    ["Barba", "Combine o acabamento com a equipe."],
    ["Visita", "Confirme endereço e horário antes de sair."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "GB",
  phoneNumber: "5551999499323",
  addressConfirmed: false,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
