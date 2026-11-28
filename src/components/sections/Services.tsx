"use client";

import { useState } from "react";
import Image from "next/image";
import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa6";
import { PiFactory, PiHouseLine, PiStorefront, PiTruck } from "react-icons/pi";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface Service {
  name: string;
  icon: IconType;
  audience: string;
  description: string;
  place: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

const services: Service[] = [
  {
    name: "Residencial",
    icon: PiHouseLine,
    audience: "Casas, departamentos y condominios.",
    description: "Tratamientos discretos con productos biodegradables, pensados para tu familia y tus mascotas, sin olor ni manchas en muebles y pisos.",
    place: "Casa o departamento",
    image: "/images/fumigacion-jardin-casa.png",
    imageAlt: "Técnico aplicando tratamiento en el jardín de una casa",
    imagePosition: "object-[35%_50%]",
  },
  {
    name: "Comercial",
    icon: PiStorefront,
    audience: "Restaurantes, oficinas, tiendas y locales con alta rotación de personas.",
    description: "Productos de grado alimenticio para cocinas y certificado de fumigación para tus inspecciones sanitarias.",
    place: "Negocio o restaurante",
    image: "/images/fumigacion-mesas-restaurante.jpg",
    imageAlt: "Técnico de Fumigaciones Posadas aplicando tratamiento en un restaurante",
  },
  {
    name: "Industrial",
    icon: PiFactory,
    audience: "Plantas, bodegas y centros logísticos que no pueden detener su operación.",
    description: "Protocolos certificados, control documentado, REPSE y personal con IMSS para tus auditorías.",
    place: "Industria o bodega",
    image: "/images/industrial.png",
    imageAlt: "Técnico con traje de protección fumigando una bodega con estantes de cajas",
  },
  {
    name: "Transporte de carga",
    icon: PiTruck,
    audience: "Cajas secas, contenedores y unidades de distribución.",
    description: "Prevención y sanitización contra la contaminación cruzada de la carga, con certificado de cada servicio.",
    place: "Transporte de carga",
    image: "/images/transporte-carga.png",
    imageAlt: "Técnico sanitizando el interior de una caja seca de tráiler",
    imagePosition: "object-[30%_60%]",
  },
];

export const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="servicios" aria-labelledby="services-title" className="bg-navy-900 py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="services-title" className="font-display max-w-3xl text-5xl leading-[1.02] font-black uppercase md:text-6xl lg:text-7xl">
          Fumigamos tu casa, tu negocio o tu empresa
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
          Usamos el producto adecuado para cada espacio y trabajamos sin interrumpir tu rutina ni tu operación.
        </p>

        <ul className="mt-12 flex flex-col gap-4 md:mt-16 lg:h-144 lg:flex-row lg:gap-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = index === activeIndex;

            return (
              <li
                key={service.name}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                style={{ flexGrow: isActive ? 2.6 : 1 }}
                className="relative flex flex-col overflow-hidden rounded-xl lg:basis-0 bg-navy-950 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:justify-end"
              >
                <div className="relative aspect-4/3 overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className={`object-cover transition-transform duration-700 ease-out ${isActive ? "lg:scale-100" : "lg:scale-110"} ${service.imagePosition ?? ""}`}
                  />
                </div>

                <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-t from-navy-950 via-navy-950/75 to-transparent to-70% lg:block" />

                <div className={`relative p-6 md:p-8 ${isActive ? "" : "lg:p-5 xl:p-6"}`}>
                  <Icon aria-hidden="true" className="size-8 text-accent" />
                  <h3 className={`font-display mt-3 text-4xl leading-none font-black uppercase transition-[font-size] duration-300 md:text-5xl ${isActive ? "" : "lg:text-[1.75rem] xl:text-[2.25rem]"}`}>
                    {service.name}
                  </h3>
                  
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="mt-4 max-w-md font-semibold text-white">{service.audience}</p>
                      <p className="mt-2 max-w-md leading-relaxed text-navy-100">{service.description}</p>
                      <a
                        href={buildWhatsAppUrl(`Hola, quiero agendar mi inspección. Lugar: ${service.place}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.95rem] font-semibold whitespace-nowrap text-navy-950 transition-colors hover:bg-accent-hover"
                      >
                        <FaWhatsapp aria-hidden="true" className="size-5" />
                        Solicitar cotización
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
