"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PiArrowLeft, PiArrowRight, PiCheckCircle } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type StepKey = "pest" | "place" | "area" | "when";

interface WizardStep {
  key: StepKey;
  question: string;
  messageLabel: string;
  options: string[];
  otherOption?: string;
  layout: "rows" | "chips";
}

type Answers = Partial<Record<StepKey, string>>;

const steps: WizardStep[] = [
  {
    key: "pest",
    question: "¿Qué plaga?",
    messageLabel: "Plaga",
    options: ["Cucarachas", "Hormigas", "Termitas", "Roedores", "Insectos voladores"],
    otherOption: "Otras",
    layout: "rows",
  },
  {
    key: "place",
    question: "¿Dónde?",
    messageLabel: "Lugar",
    options: ["Casa o departamento", "Negocio o restaurante", "Industria o bodega", "Transporte de carga"],
    layout: "rows",
  },
  {
    key: "area",
    question: "¿En qué municipio?",
    messageLabel: "Municipio",
    options: [...config.serviceArea, "Otro estado / Fuera de N.L."],
    layout: "chips",
  },
  {
    key: "when",
    question: "¿Para cuándo?",
    messageLabel: "Para",
    options: ["Lo antes posible", "Esta semana", "Solo quiero cotizar"],
    layout: "rows",
  },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const buildMessage = (answers: Answers): string => {
  const details = steps.map((step) => `${step.messageLabel}: ${answers[step.key] ?? ""}.`).join(" ");
  return `Hola, quiero agendar mi inspección. ${details}`;
};

export const QuoteWizard = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasInteracted = useRef(false);
  const [isOtherOpen, setIsOtherOpen] = useState(false);
  const [otherText, setOtherText] = useState("");
  const otherInputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isDone = stepIndex >= steps.length;
  const currentStep = steps[stepIndex];
  const progress = isDone ? 100 : (stepIndex / steps.length) * 100;
  const message = buildMessage(answers);
  const currentAnswer = currentStep ? answers[currentStep.key] : undefined;
  const hasCustomAnswer = currentAnswer !== undefined && !currentStep.options.includes(currentAnswer);
  const isOtherSelected = isOtherOpen || hasCustomAnswer;

  useEffect(() => {
    if (hasInteracted.current) headingRef.current?.focus();
  }, [stepIndex]);

  useEffect(() => {
    if (isOtherOpen) otherInputRef.current?.focus();
  }, [isOtherOpen]);

  const choose = (key: StepKey, value: string) => {
    hasInteracted.current = true;
    setIsOtherOpen(false);
    if (currentStep.otherOption && currentStep.options.includes(value)) setOtherText("");
    setAnswers((previous) => ({ ...previous, [key]: value }));
    setStepIndex((previous) => previous + 1);
  };

  const submitOther = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = otherText.trim();
    if (value) choose(currentStep.key, value);
  };

  const goBack = () => {
    hasInteracted.current = true;
    setIsOtherOpen(false);
    setStepIndex((previous) => Math.max(previous - 1, 0));
  };

  const slide = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 } };

  return (
    <section id="cotizador" aria-labelledby="quote-title" className="bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
       
        <div className="flex flex-col">
          <h2 id="quote-title" className="font-display max-w-md text-5xl leading-[1.1] font-black text-navy-900 uppercase md:text-6xl">
            ¿Con qué plaga necesitas ayuda hoy?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">Responde 4 preguntas rápidas y envíanos tu solicitud por WhatsApp.</p>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-navy-800">
            <PiCheckCircle aria-hidden="true" className="size-5 text-accent-ink" />
            Sin compromiso · No te pedimos datos aquí
          </p>
          <figure className="relative mt-10 hidden aspect-4/5 max-w-sm overflow-hidden rounded-xl lg:block">
            <Image
              src="/images/fumigacion-cuarto-servicio.jpg"
              alt="Técnico de Fumigaciones Posadas aplicando tratamiento en un cuarto de servicio"
              fill
              sizes="384px"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="self-start rounded-2xl border border-line bg-paper p-6 shadow-[0_24px_48px_-32px_rgb(14_27_51/0.45)] md:p-10">
          <div className="flex items-center justify-between gap-4 text-sm font-semibold text-navy-800" aria-live="polite">
            <span>{isDone ? "Listo" : `Paso ${stepIndex + 1} de ${steps.length}`}</span>
            <span className="tabular-nums text-ink-muted">{Math.round(progress)}%</span>
          </div>
          
          <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
            {steps.map((step, index) => (
              <span key={step.key} className="h-1.5 overflow-hidden rounded-full bg-navy-100">
                <motion.span
                  className="block h-full rounded-full bg-accent"
                  initial={false}
                  animate={{ width: index < stepIndex || isDone ? "100%" : "0%" }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: easeOut }}
                />
              </span>
            ))}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait" initial={false}>
              {!isDone ? (
                <motion.fieldset key={currentStep.key} className="min-w-0" {...slide} transition={{ duration: 0.3, ease: easeOut }}>
                  <legend className="sr-only">{currentStep.question}</legend>
                  <h3 ref={headingRef} tabIndex={-1} className="font-heading text-3xl font-extrabold text-navy-900 uppercase outline-none md:text-4xl">
                    {currentStep.question}
                  </h3>

                  {currentStep.layout === "rows" ? (
                    <ul className="mt-6 flex flex-col gap-2.5">
                      {currentStep.options.map((option) => {
                        const isSelected = !isOtherOpen && answers[currentStep.key] === option;

                        return (
                          <li key={option}>
                            <button
                              type="button"
                              onClick={() => choose(currentStep.key, option)}
                              aria-pressed={isSelected}
                              className={`group flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left text-lg font-semibold transition-[border-color,background-color] duration-200 ${isSelected ? "border-accent bg-accent/10 text-navy-900" : "border-line text-navy-900 hover:border-navy-700 hover:bg-mist"}`}
                            >
                              {option}
                              <PiArrowRight aria-hidden="true" className="size-5 text-navy-700 transition-transform duration-200 group-hover:translate-x-1" />
                            </button>
                          </li>
                        );
                      })}
                      {currentStep.otherOption && (
                        <li className={`overflow-hidden rounded-xl border transition-[border-color,background-color] duration-200 ${isOtherSelected ? "border-accent bg-accent/10" : "border-line hover:border-navy-700 hover:bg-mist"}`}>
                          <button
                            type="button"
                            onClick={() => setIsOtherOpen(true)}
                            aria-pressed={isOtherSelected}
                            aria-expanded={isOtherSelected}
                            aria-controls="quote-other-form"
                            className="group flex w-full items-center justify-between px-5 py-4 text-left text-lg font-semibold text-navy-900"
                          >
                            {currentStep.otherOption}
                            <PiArrowRight aria-hidden="true" className={`size-5 text-navy-700 transition-transform duration-200 ${isOtherSelected ? "rotate-90" : "group-hover:translate-x-1"}`} />
                          </button>
                          {isOtherSelected && (
                            <form id="quote-other-form" onSubmit={submitOther} className="flex gap-2 px-3 pb-3 sm:px-4 sm:pb-4">
                              <label htmlFor="quote-other" className="sr-only">
                                Escribe qué otra plaga tienes
                              </label>
                              <input
                                ref={otherInputRef}
                                id="quote-other"
                                type="text"
                                value={otherText}
                                onChange={(event) => setOtherText(event.target.value)}
                                placeholder="Ej. chinches, pulgas"
                                maxLength={60}
                                enterKeyHint="next"
                                className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-paper px-4 text-base text-navy-900 placeholder:text-ink-muted focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none"
                              />
                              <button
                                type="submit"
                                disabled={!otherText.trim()}
                                aria-label="Continuar"
                                className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white transition-[opacity,background-color] duration-200 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <PiArrowRight aria-hidden="true" className="size-5" />
                              </button>
                            </form>
                          )}
                        </li>
                      )}
                    </ul>
                  ) : (
                    <ul className="mt-6 grid grid-cols-2 gap-2">
                      {currentStep.options.map((option) => {
                        const isSelected = answers[currentStep.key] === option;

                        return (
                          <li key={option}>
                            <button
                              type="button"
                              onClick={() => choose(currentStep.key, option)}
                              aria-pressed={isSelected}
                              className={`h-full w-full rounded-lg border px-3 py-3 text-left text-sm leading-snug font-medium sm:px-4 sm:text-base transition-[border-color,background-color] duration-200 ${isSelected ? "border-accent bg-accent/10 text-navy-900" : "border-line text-navy-900 hover:border-navy-700 hover:bg-mist"}`}
                            >
                              {option}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {stepIndex > 0 && (
                    <button type="button" onClick={goBack} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                      <PiArrowLeft aria-hidden="true" className="size-4" />
                      Atrás
                    </button>
                  )}
                </motion.fieldset>
              ) : (
                <motion.div key="done" {...slide} transition={{ duration: 0.3, ease: easeOut }}>
                  <h3 ref={headingRef} tabIndex={-1} className="font-heading text-3xl font-extrabold text-navy-900 uppercase outline-none md:text-4xl">
                    Listo, este es tu mensaje
                  </h3>
                  <blockquote className="mt-6 rounded-xl rounded-tl-sm bg-[#dcf8c6] px-5 py-4 text-lg leading-relaxed text-ink">{message}</blockquote>
                  <ButtonLink href={buildWhatsAppUrl(message)} external size="lg" className="mt-8 w-full">
                    <FaWhatsapp aria-hidden="true" className="size-6" />
                    Enviar por WhatsApp
                  </ButtonLink>
                  <button type="button" onClick={goBack} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                    <PiArrowLeft aria-hidden="true" className="size-4" />
                    Atrás
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
