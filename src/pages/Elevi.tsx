import { Link } from "react-router-dom";
import { PaginaHero } from "../components/Layout";

const RAPIDE = [
  ["Orar", "Orarul lecțiilor pe grupe, actualizat săptămânal.", "#"],
  ["Moodle", "Lecții, teme și teste online.", "#"],
  ["Biblioteca", "Manuale electronice de specialitate și cultură generală.", "#biblioteca"],
  ["Psiholog", "Consiliere confidențială pentru elevi.", "#psiholog"],
];

export default function Elevi() {
  return (
    <>
      <PaginaHero cale="Elevi" titlu="Pentru elevi" text="Orarul, platforma de învățare, practica, cercurile și sprijinul de care ai nevoie, într-un singur loc." />

      <section className="max-w-site mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {RAPIDE.map(([t, d, h]) => (
          <a key={t} href={h} className="bg-brand text-white hover:text-white rounded-2xl p-7 flex flex-col gap-2.5 min-h-[150px]">
            <span className="text-2xl font-extrabold">{t} →</span>
            <span className="text-[15px] leading-relaxed text-brand-light">{d}</span>
          </a>
        ))}
      </section>

      <section className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h2 className="text-2xl text-brand">Consiliul elevilor</h2>
            <p className="leading-relaxed">Elevii aleși de colegi organizează campanii, concursuri și evenimente și participă la ședințele cu administrația. Reprezentantul școlii în Consiliul Național al Elevilor se alege prin vot.</p>
            <p className="text-[15px]">[Planul de activitate 2025–2026 – de încărcat]</p>
          </div>
          <div className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h2 className="text-2xl text-brand">Stagii de practică</h2>
            <p className="leading-relaxed">Practica se face în atelierele școlii și la agenții economici parteneri. Regulamentul intern privind stagiile de practică în producție este publicat la Transparență.</p>
            <Link to="/transparenta" className="font-extrabold">Vezi regulamentul →</Link>
          </div>
          <div className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h2 className="text-2xl text-brand">Cercuri și secții</h2>
            <p className="leading-relaxed">Robotică, educație pentru media, bazele legislației rutiere, volei, tenis de masă și dansuri.</p>
          </div>
          <div id="psiholog" className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h2 className="text-2xl text-brand">Asistență psihologică</h2>
            <p className="leading-relaxed">Psihologul școlii oferă consiliere individuală și activități de grup. [Program de consultații și cabinet – de completat]</p>
          </div>
        </div>
      </section>

      <section id="biblioteca" className="max-w-site mx-auto px-6 py-16 flex flex-wrap gap-6">
        <div className="flex-[1_1_480px] border-2 border-brand-light rounded-2xl p-8 flex flex-col gap-3.5">
          <h2 className="text-2xl text-brand">Biblioteca electronică</h2>
          <a href="#" className="font-extrabold text-[17px]">Manuale la disciplinele de specialitate →</a>
          <a href="#" className="font-extrabold text-[17px]">Manuale la disciplinele de cultură generală →</a>
        </div>
        <div className="flex-[1_1_480px] bg-brand-dark text-white rounded-2xl p-8 flex flex-col gap-3">
          <h2 className="text-2xl text-brand-cyan">Căminul</h2>
          <p className="leading-relaxed">Cazarea se face la începutul anului de studii: elevii din anii 2 și 3 pe 31 august, cei din anul 1 pe 1 septembrie. Ia cu tine toate documentele necesare.</p>
        </div>
      </section>
    </>
  );
}
