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
      aria-label="Hubungi kami lewat WhatsApp"
      className="group fixed bottom-4 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-[0_8px_24px_rgba(5,150,105,0.38)] transition-all duration-200 hover:-translate-y-1 hover:bg-emerald-500 sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5"
    >
      <span
        aria-hidden="true"
        className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-emerald-500"
      />
      <MessageCircle className="relative h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:rotate-12" aria-hidden="true" />
      <span className="relative hidden text-sm font-semibold whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
