"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ProcessStep {
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  { title: "Inspección", description: "Un técnico revisa el lugar sin costo." },
  { title: "Diagnóstico", description: "Identificamos la plaga y su origen, y te entregamos una propuesta por escrito." },
  { title: "Tratamiento", description: "Aplicamos el producto adecuado según la plaga, el nivel de riesgo y el uso del espacio." },
  { title: "Seguimiento", description: "Seguimiento técnico y recomendaciones preventivas." },
  { title: "Garantía", description: "Queda por escrito: 3, 6 o 12 meses, según la plaga y el nivel de riesgo." },
];

export const Process = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const fill = shouldReduceMotion ? 1 : progress;

  return (
    <section id="como-trabajamos" aria-labelledby="process-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="process-title" className="font-display max-w-2xl text-5xl leading-[1.04] font-black text-navy-900 uppercase md:text-6xl lg:text-7xl">
            Así trabajamos desde que nos escribes
          </h2>
          <ButtonLink href={buildWhatsAppUrl()} external size="lg" className="shrink-0 text-center leading-snug">
            <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
            Pedir inspección por WhatsApp
          </ButtonLink>
        </div>

        <ol ref={listRef} className="relative mt-14 grid gap-10 md:mt-20 lg:grid-cols-5 lg:gap-8">
          <span aria-hidden="true" className="absolute top-7 bottom-8 left-7 w-0.5 bg-line lg:top-7 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-0.5 lg:w-auto" />
          <motion.span aria-hidden="true" style={{ scaleY: fill }} className="absolute top-7 bottom-8 left-7 w-0.5 origin-top bg-accent lg:hidden" />
          <motion.span aria-hidden="true" style={{ scaleX: fill }} className="absolute top-7 right-[10%] left-[10%] hidden h-0.5 origin-left bg-accent lg:block" />

          {steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-6 lg:flex-col lg:items-center lg:gap-6 lg:text-center">
              <span className="font-display relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-accent bg-paper text-2xl font-black text-navy-900">
                {index + 1}
              </span>
              <div className="pt-2 lg:pt-0">
                <h3 className="font-heading text-2xl font-bold tracking-[0.02em] text-navy-900 uppercase">{step.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-ink-muted lg:mx-auto">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
