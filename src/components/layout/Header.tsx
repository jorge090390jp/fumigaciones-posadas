import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { config } from "@/lib/config";
import { navItems } from "@/lib/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const Header = () => {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <div className="bg-navy-950 text-navy-200">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-3 px-5 py-2 text-center text-xs sm:text-[0.8rem] md:justify-between md:px-8">
          <p>
            <span className="text-white">Monterrey y Área Metropolitana</span>
          </p>
          <ul className="hidden items-center gap-4 md:flex" aria-label="Horario de atención">
            {config.openingHours.map((schedule) => (
              <li key={schedule.days}>
                <span className="text-white">{schedule.shortDays}</span> {schedule.hours}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
          <a href="#inicio" className="shrink-0" aria-label={`${config.name}, ir al inicio`}>
            <Image
              src="/images/logo.jpg"
              alt={config.name}
              width={1600}
              height={464}
              priority
              className="h-9 w-auto md:h-11"
            />
          </a>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-heading text-[1.05rem] font-bold tracking-[0.04em] text-navy-900 uppercase underline decoration-transparent decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-target"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ButtonLink href={whatsappUrl} external>
                <FaWhatsapp aria-hidden="true" className="size-5" />
                Cotizar por WhatsApp
              </ButtonLink>
            </div>
            <MobileMenu items={navItems} whatsappUrl={whatsappUrl} />
          </div>
        </div>
      </header>
    </>
  );
};
