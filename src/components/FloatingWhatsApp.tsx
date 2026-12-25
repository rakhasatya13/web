import { MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';
import { buildWhatsAppUrl } from '../utils/storeLogic';

interface FloatingWhatsAppProps {
  hidden?: boolean;
}

export function FloatingWhatsApp({ hidden = false }: FloatingWhatsAppProps) {
  if (hidden) return null;

  const waUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Halo ${STORE_CONFIG.name}, saya butuh bantuan memilih aksesoris gadget.`
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp NEXORA"
      className="group fixed bottom-4 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFC82C] text-[#1E0533] shadow-[0_8px_24px_rgba(255,200,44,0.42)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#F5B400] sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
    >
      <span
        aria-hidden="true"
        className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-[#FFC82C]"
      />
      <MessageCircle className="relative h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:rotate-12" aria-hidden="true" />
      <span className="relative hidden text-sm font-bold whitespace-nowrap sm:inline">Chat WhatsApp</span>
    </a>
  );
}
