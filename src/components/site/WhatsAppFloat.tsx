import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/cms-types";

export function WhatsAppFloat({ whatsapp }: { whatsapp: string }) {
  return (
    <a
      href={waLink(whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-14 min-w-14 items-center gap-2 rounded-full bg-[image:var(--gradient-accent)] px-4 font-semibold text-accent-foreground shadow-[var(--shadow-lift)] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
