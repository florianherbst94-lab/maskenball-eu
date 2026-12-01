import Link from "next/link";
import { eventConfig } from "@/config/event";

export default function Footer() {
  const currentYear = 2027;

  return (
    <footer className="bg-deepBlack border-t border-white/5 pt-20 pb-10 text-center text-sm">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center">
        <h2 className="font-serif text-2xl tracking-[0.2em] text-ivoryWhite mb-2 uppercase">
          {eventConfig.name} {eventConfig.subtitle}
        </h2>
        <p className="text-mutedGrey tracking-widest mb-12 uppercase">
          {eventConfig.date} · {eventConfig.location.city}
        </p>

        <p className="text-champagneGold tracking-[0.3em] text-xs font-semibold mb-16">
          {eventConfig.brand}
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 text-mutedGrey">
          <a
            href={eventConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ivoryWhite transition-colors"
          >
            Instagram
          </a>
          <Link href="/impressum" className="hover:text-ivoryWhite transition-colors">
            Impressum
          </Link>
          <Link href="/datenschutz" className="hover:text-ivoryWhite transition-colors">
            Datenschutz
          </Link>
          <a href="mailto:info@maskenball.eu" className="hover:text-ivoryWhite transition-colors">
            Kontakt
          </a>
        </div>

        <div className="mt-16 text-xs text-white/20">
          &copy; {currentYear} {eventConfig.brand}. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
