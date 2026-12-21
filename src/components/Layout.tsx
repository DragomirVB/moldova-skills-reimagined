import { useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CONTACT, FILIALE } from "../data/continut";

const MENIU = [
  { titlu: "Despre noi", href: "/despre" },
  { titlu: "Meserii", href: "/meserii" },
  { titlu: "Educație", href: "/educatie" },
  { titlu: "Elevi", href: "/elevi" },
  { titlu: "Admitere", href: "/admitere" },
  { titlu: "Transparență", href: "/transparenta" },
  { titlu: "Noutăți", href: "/noutati" },
  { titlu: "Contacte", href: "/contacte" },
];

export function Antet() {
  const [deschis, setDeschis] = useState(false);
  const { pathname } = useLocation();
  const peAdmitere = pathname === "/admitere";

  return (
    <div>
      <div className="bg-brand-dark text-white text-sm font-medium">
        <div className="max-w-site mx-auto px-6 py-2.5 flex flex-wrap gap-x-6 gap-y-1 justify-between items-center">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <span>{CONTACT.telefoane[0]} · {CONTACT.telefoane[1]}</span>
            <a href={`mailto:${CONTACT.email}`} className="text-white hover:text-brand-cyan">{CONTACT.email}</a>
          </div>
          <div className="flex gap-4 items-center">
            <a href={CONTACT.facebook} className="text-white hover:text-brand-cyan">Facebook</a>
            <a href={CONTACT.instagram} className="text-white hover:text-brand-cyan">Instagram</a>
            <span className="bg-brand-cyan text-brand-ink px-2 py-0.5 rounded font-bold">RO</span>
            <span title="Versiunea în engleză va fi adăugată după aprobarea variantei în română">EN</span>
          </div>
        </div>
      </div>
      <header className="border-b border-brand-light bg-white">
        <div className="max-w-site mx-auto px-6 py-3 flex flex-wrap gap-6 items-center justify-between">
          <Link to="/" aria-label="Pagina principală">
            <img src="/img/logo.svg" alt="IP Școala Profesională nr. 6 din Chișinău" className="h-20 md:h-24 w-auto" />
          </Link>
          <button
            type="button"
            className="lg:hidden border-2 border-brand-light rounded-lg px-4 py-2 font-bold text-brand"
            aria-expanded={deschis}
            onClick={() => setDeschis(!deschis)}
          >
            Meniu
          </button>
          <nav
            aria-label="Meniu principal"
            className={`${deschis ? "flex" : "hidden"} lg:flex w-full lg:w-auto flex-col lg:flex-row flex-wrap gap-4 lg:gap-5 xl:gap-7 lg:items-center font-bold`}
          >
            {MENIU.map((m) => (
              <NavLink
                key={m.href}
                to={m.href}
                onClick={() => setDeschis(false)}
                className={({ isActive }) =>
                  `py-1.5 border-b-[3px] ${isActive ? "border-brand-cyan" : "border-transparent"} text-brand hover:text-brand-cyan`
                }
              >
                {m.titlu}
              </NavLink>
            ))}
            {peAdmitere && (
              <a href={CONTACT.eAdmitere} className="bg-brand text-white hover:text-white hover:bg-brand-dark px-5 py-3.5 rounded-lg">
                Aplică acum
              </a>
            )}
          </nav>
        </div>
      </header>
    </div>
  );
}

function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Subsol() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-site mx-auto px-6 pt-16 pb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-[15px] leading-relaxed">
        <div className="flex flex-col gap-3">
          <img src="/img/logo-alb.svg" alt="IP Școala Profesională nr. 6" className="h-24 w-auto self-start" />
          <span className="text-brand-light">Formăm meseriași din 1981.</span>
        </div>
        {FILIALE.map((f) => (
          <div key={f.nume}>
            <div className="text-brand-cyan font-extrabold mb-2">{f.nume}</div>
            {f.adresa.replace(", mun. Chișinău", "")}
            <a
              href={f.harta}
              className="mt-3 h-28 rounded-lg bg-[#1b3463] flex flex-col items-center justify-center gap-1.5 text-sm font-bold text-white hover:text-brand-cyan"
            >
              <PinIcon className="text-brand-cyan" />
              Vezi pe hartă →
            </a>
          </div>
        ))}
        <div className="min-w-0">
          <div className="text-brand-cyan font-extrabold mb-2">Contacte</div>
          {CONTACT.telefoane.slice(0, 2).map((t) => (
            <div key={t}>{t}</div>
          ))}
          <a href={`mailto:${CONTACT.email}`} className="text-white hover:text-brand-cyan break-all">{CONTACT.email}</a>
          <div className="mt-3 flex gap-4 font-bold">
            <a href={CONTACT.facebook} className="text-white hover:text-brand-cyan">Facebook</a>
            <a href={CONTACT.instagram} className="text-white hover:text-brand-cyan">Instagram</a>
          </div>
        </div>
      </div>
      <div className="max-w-site mx-auto px-6 py-5 border-t border-[#1b3463] flex flex-wrap justify-between gap-3 text-sm text-brand-light">
        <span>© 2026 IP Școala Profesională nr. 6 din Chișinău</span>
        <span>Realizat de AI în Acțiune</span>
      </div>
    </footer>
  );
}

export function PaginaHero({ titlu, text, cale }: { titlu: string; text: string; cale: string }) {
  return (
    <section className="bg-brand text-white relative overflow-hidden">
      <img src="/img/decor.svg" alt="" aria-hidden="true" className="absolute -right-48 -top-32 w-[700px] opacity-20 pointer-events-none" />
      <div className="relative max-w-site mx-auto px-6 py-14 flex flex-col gap-4">
        <span className="text-sm text-brand-light font-bold">
          <Link to="/" className="text-brand-light hover:text-brand-cyan">Acasă</Link> / {cale}
        </span>
        <h1 className="text-4xl md:text-6xl leading-tight">{titlu}</h1>
        <p className="text-lg md:text-xl font-medium max-w-3xl leading-relaxed text-brand-light">{text}</p>
      </div>
    </section>
  );
}

export { PinIcon };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Antet />
      <main className="flex-1">{children}</main>
      <Subsol />
    </div>
  );
}
