import { Link } from "react-router-dom";
import { PaginaHero, PinIcon } from "../components/Layout";
import { CONTACT, FILIALE } from "../data/continut";

export default function Contacte() {
  return (
    <>
      <PaginaHero cale="Contacte" titlu="Contacte" text="Ne găsești în două filiale din Chișinău. Sună-ne, scrie-ne sau vino direct." />

      <section className="max-w-site mx-auto px-6 pt-16 pb-6 grid md:grid-cols-3 gap-5">
        <a href="tel:+37322518243" className="border-2 border-brand-light rounded-2xl p-7 flex flex-col gap-1.5 text-brand">
          <span className="text-sm font-extrabold text-brand-muted">TELEFON</span>
          <span className="text-2xl font-extrabold">{CONTACT.telefoane[0]}</span>
          <span className="font-bold">{CONTACT.telefoane.slice(1).join(" · ")}</span>
        </a>
        <a href={`mailto:${CONTACT.email}`} className="border-2 border-brand-light rounded-2xl p-7 flex flex-col gap-1.5 text-brand">
          <span className="text-sm font-extrabold text-brand-muted">E-MAIL</span>
          <span className="text-lg font-extrabold break-all">{CONTACT.email}</span>
        </a>
        <div className="border-2 border-brand-light rounded-2xl p-7 flex flex-col gap-1.5 text-brand">
          <span className="text-sm font-extrabold text-brand-muted">REȚELE SOCIALE</span>
          <a href={CONTACT.facebook} className="text-2xl font-extrabold">Facebook →</a>
          <a href={CONTACT.instagram} className="text-2xl font-extrabold">Instagram →</a>
        </div>
      </section>

      <section className="max-w-site mx-auto px-6 pt-6 pb-20 grid md:grid-cols-2 gap-6">
        {FILIALE.map((f) => (
          <div key={f.nume} className="border-2 border-brand-light rounded-2xl overflow-hidden flex flex-col">
            <img src={f.poza} alt={`Clădirea ${f.nume.toLowerCase()}`} className="w-full h-56 object-cover" />
            <div className="p-7 flex flex-col gap-3">
              <h2 className="text-3xl text-brand">{f.nume}</h2>
              <p className="text-[17px] leading-relaxed">{f.adresa}<br />{f.detalii}</p>
              <a href={f.harta} className="h-56 rounded-xl bg-brand-light flex flex-col items-center justify-center gap-3 text-brand font-extrabold text-center p-4">
                <PinIcon className="w-11 h-11" />
                <span className="text-lg">{f.adresa.replace(", mun. Chișinău", "")}</span>
                <span className="bg-brand text-white px-4 py-2.5 rounded-full text-[15px]">Deschide în Google Maps →</span>
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-wrap gap-8 items-center justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl text-brand">Program de lucru</h2>
            <p className="text-[17px] leading-relaxed">Luni – vineri: 8:00 – 16:30 · Pauză 12:00 – 12:30<br />Comisia de admitere lucrează și sâmbăta în perioada admiterii.</p>
          </div>
          <Link to="/admitere" className="bg-brand text-white hover:text-white px-7 py-4 rounded-lg font-extrabold">Informații despre admitere</Link>
        </div>
      </section>
    </>
  );
}
