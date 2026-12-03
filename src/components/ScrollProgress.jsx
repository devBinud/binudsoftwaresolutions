import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';

const SHOW_AFTER = 200; // px scrolled before the button appears

/* Scroll indicator above the WhatsApp button: the ring fills as the page is read,
   tapping it returns to the top (hidden in the admin area). */
const ScrollProgress = () => {
  const { pathname } = useLocation();
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) return undefined;

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      // Written straight to the ring so scrolling does not re-render React
      if (ringRef.current) ringRef.current.style.strokeDashoffset = 100 - progress * 100;
      setVisible(window.scrollY > SHOW_AFTER);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
      className={`group fixed bottom-[88px] right-[26px] sm:bottom-24 sm:right-[30px] z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-[0_4px_12px_rgba(6,36,58,0.18)] transition-all duration-300 print:hidden ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
      }`}
    >
      <svg viewBox="0 0 44 44" fill="none" strokeWidth="3" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="22" cy="22" r="20" className="stroke-line" />
        <circle
          ref={ringRef}
          cx="22"
          cy="22"
          r="20"
          pathLength="100"
          strokeDasharray="100"
          strokeLinecap="round"
          className="stroke-primary"
          style={{ strokeDashoffset: 100 }}
        />
      </svg>
      <FiArrowUp size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
};

export default ScrollProgress;
