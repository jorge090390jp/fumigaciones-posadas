"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import { areaCoordinates, coverageCenter, coverageMapImage, coverageRadiusKm, kmToMapPixels, projectToMap } from "@/lib/coverageMap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const center = projectToMap(coverageCenter);
const radius = kmToMapPixels(coverageRadiusKm);

const easeOut = [0.16, 1, 0.3, 1] as const;

export const Coverage = () => {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const message = selectedArea ? `Hola, quiero agendar mi inspección. Municipio: ${selectedArea}.` : undefined;
  const selectedCoordinates = selectedArea ? areaCoordinates[selectedArea] : undefined;
  const selectedPoint = selectedCoordinates ? projectToMap(selectedCoordinates) : null;

  return (
    <section id="cobertura" aria-labelledby="coverage-title" className="overflow-hidden bg-navy-900 py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0">

        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="coverage-title" className="font-display text-5xl leading-[1.04] font-black uppercase md:text-6xl">
            Vamos a tu casa o negocio en Monterrey y área metropolitana
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-navy-100">
            Elige tu municipio y pide la inspección.
          </p>
        </div>

        {/* Map */}
        <figure className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="relative overflow-hidden rounded-xl bg-paper shadow-[0_32px_64px_-24px_rgb(5_10_20/0.7)]" style={{ aspectRatio: `${coverageMapImage.width} / ${coverageMapImage.height}` }}>
            <Image
              src={coverageMapImage.src}
              alt={`Mapa de Monterrey y su área metropolitana con un radio de cobertura de ${coverageRadiusKm} km`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover grayscale-[0.85] contrast-[1.05]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-navy-700/15 mix-blend-multiply" />

            <svg viewBox={`0 0 ${coverageMapImage.width} ${coverageMapImage.height}`} aria-hidden="true" className="absolute inset-0 size-full">
              <motion.circle
                cx={center.x}
                cy={center.y}
                r={radius}
                className="fill-accent/15 stroke-accent-ink"
                strokeWidth={6}
                strokeDasharray="18 12"
                style={{ transformOrigin: `${center.x}px ${center.y}px` }}
                initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: easeOut }}
              />

              {config.serviceArea.map((area) => {
                const coordinates = areaCoordinates[area];
                if (!coordinates || area === selectedArea) return null;

                const point = projectToMap(coordinates);

                return <circle key={area} cx={point.x} cy={point.y} r={11} className="fill-navy-900 stroke-white" strokeWidth={4} />;
              })}

              {/* Selected marker is drawn last so it and its label sit above the other markers */}
              {selectedPoint && selectedArea && (
                <g>
                  <circle cx={selectedPoint.x} cy={selectedPoint.y} r={18} className="fill-accent stroke-navy-950" strokeWidth={6} />
                  <text x={selectedPoint.x} y={selectedPoint.y - 34} textAnchor="middle" className="fill-navy-950 stroke-white font-sans text-[40px] font-bold" strokeWidth={6} paintOrder="stroke">
                    {selectedArea}
                  </text>
                </g>
              )}
            </svg>

            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-0 bottom-0 rounded-tl-md bg-paper/60 px-1.5 py-0.5 text-[7px] leading-tight text-navy-800/70 transition-colors hover:text-navy-900"
            >
              © OpenStreetMap
            </a>
          </div>
        </figure>

        {/* Areas  */}
        <div className="lg:col-start-1 lg:row-start-2">
          <ul aria-label="Municipios que atendemos" className="flex flex-wrap gap-2.5 lg:mt-9">
            {config.serviceArea.map((area) => {
              const isSelected = area === selectedArea;

              return (
                <li key={area}>
                  <button
                    type="button"
                    onClick={() => setSelectedArea(isSelected ? null : area)}
                    aria-pressed={isSelected}
                    className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 font-medium transition-[background-color,border-color,color] duration-200 cursor-pointer ${isSelected ? "border-accent bg-accent text-navy-950" : "border-white/25 text-white hover:border-white/60 hover:bg-white/5"}`}
                  >
                    {area}
                  </button>
                </li>
              );
            })}
          </ul>

          <ButtonLink href={buildWhatsAppUrl(message)} external size="lg" className="mt-9 text-center leading-snug">
            <FaWhatsapp aria-hidden="true" className="size-6 shrink-0" />
            <span aria-live="polite">{selectedArea ? `Solicitar cotización en ${selectedArea}` : "Pedir cotización por WhatsApp"}</span>
          </ButtonLink>

          <p className="mt-6 text-sm text-navy-200">¿Estás en otro estado o fuera de N.L.? Escríbenos y lo revisamos.</p>
        </div>
      </div>
    </section>
  );
};
