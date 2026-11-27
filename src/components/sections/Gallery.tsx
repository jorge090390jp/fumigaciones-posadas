"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { FaInstagram } from "react-icons/fa6";
import { config } from "@/lib/config";

type GalleryItem = { type: "image"; src: string; alt: string; className: string; position?: string } | { type: "video"; src: string; label: string; className: string };

const items: GalleryItem[] = [
  {
    type: "video",
    src: "/videos/video03.mp4",
    label: "Técnico aplicando tratamiento en la cocina de un negocio",
    className: "col-start-1 row-start-1 row-span-2 md:col-start-1 md:row-start-1 md:row-span-2",
  },
  {
    type: "image",
    src: "/images/fumigacion-entrada-veterinaria.jpg",
    alt: "Técnico de Fumigaciones Posadas aplicando tratamiento en la entrada de un negocio",
    className: "col-span-2 col-start-1 row-start-3 md:col-start-2 md:row-span-2 md:row-start-1",
    position: "object-[60%_50%]",
  },
  {
    type: "image",
    src: "/images/fumigacion-piso-restaurante.jpg",
    alt: "Técnico fumigando el área de mesas de un restaurante",
    className: "col-start-2 row-start-1 row-span-2 md:col-start-4 md:row-span-2 md:row-start-1",
    position: "object-[62%_50%]",
  },
  {
    type: "image",
    src: "/images/fumigacion-pasillo.jpg",
    alt: "Técnico aplicando tratamiento en un pasillo",
    className: "col-start-1 row-start-4 row-span-2 md:col-start-1 md:row-span-2 md:row-start-3",
  },
  {
    type: "video",
    src: "/videos/video01.mp4",
    label: "Equipo de aspersión de Fumigaciones Posadas en una oficina",
    className: "col-start-2 row-start-4 row-span-2 md:col-start-2 md:row-span-2 md:row-start-3",
  },
  {
    type: "image",
    src: "/images/camioneta-edificio-departamentos.jpg",
    alt: "Camioneta de Fumigaciones Posadas frente a un edificio de departamentos",
    className: "col-span-2 col-start-1 row-start-6 md:col-span-2 md:col-start-3 md:row-span-2 md:row-start-3",
    position: "object-[50%_72%]",
  },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const GalleryVideo = ({ src, label }: { src: string; label: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.4 });
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || shouldReduceMotion) return;

    if (isInView) {
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [isInView, shouldReduceMotion]);

  return (
    <video
      ref={videoRef}
      src={`${src}#t=0.1`}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      controls={shouldReduceMotion}
      className="absolute inset-0 size-full object-cover"
    />
  );
};

export const Gallery = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section id="galeria" aria-labelledby="gallery-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="gallery-title" className="font-display text-5xl leading-[1.04] font-black text-navy-900 uppercase md:text-6xl lg:text-7xl">
              Nuestro equipo en servicio
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">Fotos de trabajos reales en casas, negocios e industria.</p>
          </div>
          <a
            href={config.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start font-semibold text-navy-900 underline decoration-navy-200 underline-offset-[6px] transition-colors hover:decoration-navy-900 md:self-auto"
          >
            <FaInstagram aria-hidden="true" className="size-5" />
            Ver más en {config.social.instagram.handle}
          </a>
        </div>

        <ul className="mt-12 grid auto-rows-44 grid-cols-2 gap-3 md:mt-16 md:auto-rows-52 md:grid-cols-4 md:gap-4">
          {items.map((item, index) => (
            <motion.li
              key={item.src}
              className={`relative overflow-hidden rounded-xl ${item.className}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div
                className="absolute inset-0 bg-navy-100"
                variants={{ hidden: shouldReduceMotion ? {} : { clipPath: "inset(100% 0 0 0)" }, visible: { clipPath: "inset(0% 0 0 0)" } }}
                transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: easeOut }}
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={`object-cover ${item.position ?? ""}`}
                  />
                ) : (
                  <GalleryVideo src={item.src} label={item.label} />
                )}
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
