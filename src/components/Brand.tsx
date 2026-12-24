import { ArrowUpRight } from "lucide-react";
import { whatsapp, whatsappConfigurado } from "@/config";

export function Mark() {
  return (
    <svg viewBox="0 0 44 38" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M0 36 19 2h11L11 36H0Zm17 0L32 9l12 27H33l-2.6-7.1H21L17 36Z"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <a
      className="brand inline-flex items-center"
      href="#inicio"
      aria-label="Avanço AI, início"
    >
      <Mark />
      Avanço AI
    </a>
  );
}

export function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 1.4a10.4 10.4 0 0 0-9.04 15.55L1.5 22.7l5.84-1.48A10.4 10.4 0 1 0 12 1.4Zm0 1.87a8.53 8.53 0 1 1-4.3 15.9l-3.61.93.9-3.47A8.53 8.53 0 0 1 12 3.27Z"
      />
      <path d="M8.73 6.93c-.46 0-.82.16-1.13.52-1.49 1.73-.58 3.64.05 4.56 1.26 1.85 3.16 3.82 6.34 4.68 1.53.41 3.44-.46 3.51-2.04.03-.48-.08-.57-.47-.77l-2.11-1.03c-.35-.17-.57-.11-.78.19l-.97 1.1c-.19.21-.42.18-.78.01a7.73 7.73 0 0 1-3.03-2.71c-.22-.35-.11-.47.11-.7.69-.72.87-1.01.68-1.48L9.38 7.3c-.12-.27-.28-.37-.65-.37Z" />
    </svg>
  );
}

export function Contact({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "nav" | "primary" | "footer";
}) {
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`contact ${variant}`}
      title={
        whatsappConfigurado
          ? "Abrir conversa no WhatsApp"
          : "Escolher contato no WhatsApp"
      }
    >
      {variant !== "nav" && <WhatsAppIcon />}
      {children}
      {variant === "nav" && <ArrowUpRight size={18} strokeWidth={2} />}
    </a>
  );
}
