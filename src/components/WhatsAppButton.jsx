import { useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_URL = 'https://wa.me/919706393924';

/* Floating WhatsApp chat button, bottom-right on every public page (hidden in the admin area).
   Phones show only the round icon so the label does not cover the page. */
const WhatsAppButton = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return null;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Need help? Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-6 z-30 flex items-center gap-2 rounded-full font-sans print:hidden"
    >
      <span className="hidden sm:block rounded-[5px] bg-white px-3 py-2 text-[13px] leading-[18px] text-ink shadow-[0_2px_10px_rgba(6,36,58,0.18)]">
        Need Help? <strong className="font-semibold">Chat with us</strong>
      </span>
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#2db742] text-white shadow-[0_4px_12px_rgba(6,36,58,0.25)] transition-colors duration-200 group-hover:bg-[#259a37]">
        <FaWhatsapp size={34} aria-hidden="true" />
      </span>
    </a>
  );
};

export default WhatsAppButton;
