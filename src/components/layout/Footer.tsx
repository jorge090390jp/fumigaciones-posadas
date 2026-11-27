import Image from "next/image";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { PiEnvelopeSimple } from "react-icons/pi";
import { config } from "@/lib/config";
import { navItems } from "@/lib/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const linkClassName = "inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-navy-900";

const headingClassName = "font-heading text-sm font-bold tracking-[0.08em] text-navy-900 uppercase";

export const Footer = () => {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 xl:grid-cols-[1.3fr_0.8fr_1.3fr_1fr] xl:gap-12">
        <div>
          <a href="#inicio" aria-label={`${config.name}, ir al inicio`} className="inline-block">
            <Image
              src="/images/logo.jpg"
              alt={config.name}
              width={1600}
              height={464}
              className="h-11 w-auto"
            />
          </a>
          <p className="mt-5 max-w-xs leading-relaxed text-ink-muted">Control de plagas residencial, comercial, industrial y de transporte en Monterrey y área metropolitana.</p>
        </div>

        <nav aria-label="Pie de página">
          <h2 className={headingClassName}>Secciones</h2>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClassName}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClassName}>Contacto</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                <FaWhatsapp aria-hidden="true" className="size-4" />
                {config.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${config.email}`} className={`${linkClassName} wrap-anywhere`}>
                <PiEnvelopeSimple aria-hidden="true" className="size-4 shrink-0" />
                {config.email}
              </a>
            </li>
            <li>
              <a href={config.social.facebook.url} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                <FaFacebook aria-hidden="true" className="size-4" />
                {config.social.facebook.label}
              </a>
            </li>
            <li>
              <a href={config.social.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                <FaInstagram aria-hidden="true" className="size-4" />
                {config.social.instagram.handle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={headingClassName}>Horario</h2>
          <ul className="mt-4 space-y-2.5 text-ink-muted">
            {config.openingHours.map((schedule) => (
              <li key={schedule.days}>
                <span className="font-medium text-navy-900">{schedule.days}</span>
                <br />
                {schedule.hours}
              </li>
            ))}
          </ul>
          <h2 className={`${headingClassName} mt-7`}>Formas de pago</h2>
          <p className="mt-3 text-ink-muted">{config.paymentMethods.join(" · ")}</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © 2026 {config.name}. Todos los derechos reservados.
          </p>
          <p>{config.address}</p>
        </div>
      </div>
    </footer>
  );
};
