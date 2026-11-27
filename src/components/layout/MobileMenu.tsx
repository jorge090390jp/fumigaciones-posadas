"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PiList, PiX } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import type { NavItem } from "@/types";

interface MobileMenuProps {
  items: NavItem[];
  whatsappUrl: string;
}

interface ButtonPosition {
  top: number;
  left: number;
}

const easeOut = [0.16, 1, 0.3, 1] as const;

export const MobileMenu = ({ items, whatsappUrl }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonPosition, setButtonPosition] = useState<ButtonPosition | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="xl:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => {
          const rect = toggleRef.current?.getBoundingClientRect();
          if (rect) setButtonPosition({ top: rect.top, left: rect.left });
          setIsOpen(true);
        }}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label="Abrir menú"
        className="inline-flex size-11 items-center justify-center rounded-full border border-line text-navy-900 transition-colors hover:bg-mist"
      >
        <PiList aria-hidden="true" className="size-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-navy-900 text-white"
            initial={shouldReduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: easeOut }}
          >
            <div className="relative shrink-0" style={{ height: (buttonPosition?.top ?? 10) + 54 }}>
              <span className="font-display absolute left-5 flex h-11 items-center text-2xl font-black tracking-[0.02em] uppercase" style={{ top: buttonPosition?.top ?? 10 }}>
                Posadas
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Cerrar menú"
                style={buttonPosition ? { top: buttonPosition.top, left: buttonPosition.left } : { top: 10, right: 20 }}
                className="absolute inline-flex size-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"
              >
                <PiX aria-hidden="true" className="size-6" />
              </button>
            </div>

            <nav aria-label="Menú móvil" className="flex-1 px-5 pt-6">
              <ul className="flex flex-col">
                {items.map((item, index) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-white/10"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.12 + index * 0.05, duration: 0.4, ease: easeOut }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="font-display flex items-center justify-between py-4 text-4xl leading-none font-black tracking-[0.01em] uppercase transition-colors hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="space-y-5 px-5 pt-8 pb-10">
              <ButtonLink href={whatsappUrl} external size="lg" className="w-full" onClick={() => setIsOpen(false)}>
                <FaWhatsapp aria-hidden="true" className="size-5" />
                Cotizar por WhatsApp
              </ButtonLink>
              <ul className="space-y-1 text-sm text-navy-200">
                {config.openingHours.map((schedule) => (
                  <li key={schedule.days}>
                    <span className="text-white">{schedule.days}:</span> {schedule.hours}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
