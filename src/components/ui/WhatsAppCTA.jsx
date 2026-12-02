import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/constants/business";

export default function WhatsAppCTA({
  children = "Book a Service",
  message = "Hello, I would like to inquire about your AC services.",
  className = "",
}) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary ${className}`}
    >
      <MessageCircle size={19} aria-hidden="true" />

      {children}
    </a>
  );
}
