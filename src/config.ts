// Use apenas dígitos, com DDI e DDD. Os links são gerados no build.
export const WHATSAPP_COMERCIAL = "5571996463942";
export const EMAIL_COMERCIAL = "";
export const MENSAGEM_WHATSAPP =
  "Olá! Quero um diagnóstico gratuito da Avanço AI para minha empresa.";

const numero = WHATSAPP_COMERCIAL.replace(/\D/g, "");
export const whatsappConfigurado = /^[1-9]\d{7,14}$/.test(numero);
// Sem número, o WhatsApp permite escolher o contato. Nunca direcionar a um terceiro.
export const whatsapp = `https://wa.me/${whatsappConfigurado ? numero : ""}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;
export const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(EMAIL_COMERCIAL)
  ? EMAIL_COMERCIAL
  : null;
export const site = {
  url: "https://www.avancoai.com.br",
  title: "Avanço AI | IA para atendimento, vendas e automação de empresas",
  description:
    "Implantamos agentes de WhatsApp, automações e integrações sob medida para sua empresa atender melhor, vender mais e perder menos tempo.",
};
export const navigation = [
  ["Soluções", "#solucoes"],
  ["Como funciona", "#como-funciona"],
  ["Segmentos", "#segmentos"],
  ["FAQ", "#faq"],
] as const;
