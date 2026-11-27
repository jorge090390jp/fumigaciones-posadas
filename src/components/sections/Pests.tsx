"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { PiArrowUpRight, PiInfo } from "react-icons/pi";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useCanHover } from "@/hooks/useCanHover";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface Pest {
  name: string;
  sign: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

const pests: Pest[] = [
  { name: "Cucarachas", sign: "Salen de noche en la cocina, el baño o el drenaje.", image: "/images/cucarachas.jpeg", imageAlt: "Cucarachas en la esquina de un baño junto a una coladera" },
  { name: "Hormigas", sign: "Hacen filas hacia la comida y regresan aunque limpies.", image: "/images/hormigas.png", imageAlt: "Fila de hormigas sobre la barra de una cocina" },
  { name: "Termitas", sign: "Polvito junto a la madera, puertas o muebles que suenan huecos.", image: "/images/termitas.png", imageAlt: "Zoclo de madera carcomido por termitas" },
  { name: "Roedores", sign: "Excremento, cajas mordidas o ruidos en el techo.", image: "/images/roedores.jpeg", imageAlt: "Rata junto a cajas de cartón en una bodega", imagePosition: "object-[62%_75%]" },
  { name: "Insectos voladores", sign: "Moscas y mosquitos que no bajan aunque cierres todo.", image: "/images/insectos-voladores.jpg", imageAlt: "Moscas e insectos voladores sobre una superficie clara" },
];

export const Pests = () => {
  const canHover = useCanHover();

  return (
    <section id="plagas" aria-labelledby="pests-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="pests-title" className="font-display text-5xl leading-[1.02] font-black text-navy-900 uppercase md:text-6xl lg:text-7xl">
            Cucarachas, hormigas, termitas, roedores e insectos voladores
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink-muted lg:pb-2">
            Cada plaga se trata distinto. En la inspección identificamos cuál es, cuánto se ha extendido y por dónde entra.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:gap-4 lg:auto-rows-[minmax(18rem,auto)] lg:grid-cols-3">
          {pests.map((pest, index) => {
            const isFeatured = index === 0;

            return (
              <li key={pest.name} className={isFeatured ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <motion.a
                  href={buildWhatsAppUrl(`Hola, quiero agendar una inspección. Plaga: ${pest.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial="idle"
                  whileHover="locked"
                  whileFocus="locked"
                  whileInView={canHover ? undefined : "locked"}
                  viewport={{ amount: 0.6 }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl bg-navy-900 text-white"
                >
                  <div className={`relative flex-1 overflow-hidden ${isFeatured ? "min-h-64" : "min-h-42"}`}>
                    <Image
                      src={pest.image}
                      alt={pest.imageAlt}
                      fill
                      sizes={isFeatured ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${pest.imagePosition ?? ""}`}
                    />
                  </div>

                  <div className="p-4 md:p-6">
                    <h3 className={`font-display leading-none font-black uppercase ${isFeatured ? "text-5xl md:text-6xl" : "text-[1.6rem] md:text-4xl"}`}>
                      {pest.name}
                    </h3>

                    <p className={`mt-2 text-navy-100 ${isFeatured ? "max-w-sm text-base md:text-lg" : "text-sm md:text-base"}`}>{pest.sign}</p>
                    
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Pedir inspección
                      <PiArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.a>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="flex max-w-xl items-start gap-3 text-ink-muted">
            <PiInfo aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-navy-700" />
            No atendemos aves ni abejas: requieren protocolos especializados de conservación.
          </p>
          <ButtonLink href={buildWhatsAppUrl()} external size="lg">
            <FaWhatsapp aria-hidden="true" className="size-6" />
            ¿No sabes cuál es? Pide tu inspección
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};
