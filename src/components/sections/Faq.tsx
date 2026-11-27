"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PiPlus } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  { question: "¿La inspección tiene costo?", answer: "No. La inspección es gratuita e incluye un diagnóstico profesional y una propuesta por escrito." },
  { question: "¿Es seguro para niños y mascotas?", answer: "Usamos productos biodegradables, de grado alimenticio y registrados ante COFEPRIS, pensados para espacios con niños, mascotas y personal." },
  { question: "¿Deja olor o manchas?", answer: "No. Nuestros tratamientos no dejan olor molesto ni manchan muebles o pisos." },
  { question: "¿Cuánto cuesta el servicio?", answer: "Depende del tipo de plaga, del nivel de riesgo y del lugar. Después de la inspección te damos una cotización clara." },
  { question: "¿Y si la plaga regresa?", answer: "Tu servicio tiene garantía por escrito de 3, 6 o 12 meses, según el tipo de plaga y el nivel de riesgo." },
  { question: "¿Me dan factura y certificado?", answer: "Sí. Contamos con facturación y emitimos certificado de fumigación." },
  { question: "¿Cómo puedo pagar?", answer: "Con tarjeta Visa o Mastercard, en efectivo o por transferencia." },
  { question: "¿Atienden aves o abejas?", answer: "No. Atendemos plagas urbanas y de negocios. Aves y abejas requieren protocolos especializados de conservación." },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const FaqQuestion = ({ question, answer }: FaqItem) => {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className="border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-navy-900 transition-colors hover:text-navy-700 md:text-xl"
        >
          {question}
          <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-line bg-paper transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : ""}`}>
            <PiPlus aria-hidden="true" className="size-4 text-navy-900" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className="overflow-hidden"
            initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.35, ease: easeOut }}
          >
            <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Faq = () => {
  return (
    <section id="preguntas" aria-labelledby="faq-title" className="bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-title" className="font-display text-5xl leading-[1.04] font-black text-navy-900 uppercase md:text-6xl">
            Lo que nos preguntan antes de agendar
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">¿Tienes otra duda? Escríbenos por WhatsApp y te ayudamos.</p>
          
          <ButtonLink href={buildWhatsAppUrl("Hola, tengo una duda sobre el servicio de fumigación.")} external size="lg" className="mt-8 text-center leading-snug">
            <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
            Preguntar por WhatsApp
          </ButtonLink>
        </div>

        <div className="border-t border-line">
          {faqs.map((faq) => (
            <FaqQuestion key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};
