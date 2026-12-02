import { MessageCircle } from "lucide-react";

import { getWhatsAppUrl } from "@/constants/business";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact EREngineers on WhatsApp"
      className="group fixed right-5 bottom-5 z-40
      flex size-14 items-center justify-center
      rounded-full bg-[#128C4A] text-white
      shadow-xl transition-all duration-300
      motion-safe:hover:scale-110
      hover:bg-[#0D743C] md:right-7 md:bottom-7"
    >
      <MessageCircle size={27} strokeWidth={2} aria-hidden="true" />

      <span
        className="pointer-events-none absolute
        right-full mr-3 hidden whitespace-nowrap
        rounded-lg bg-secondary px-4 py-2.5
        text-xs font-medium text-white shadow-lg
        md:group-hover:block
        md:group-focus-visible:block"
      >
        Chat with us
      </span>
    </a>
  );
}
