import { PaginaHero } from "../components/Layout";

const RAPIDE = [
  ["Orarul", "Orarul lecțiilor pe grupe, actualizat săptămânal.", "#orar"],
  ["Consiliul elevilor", "Vocea elevilor în fața administrației.", "#consiliul-elevilor"],
  ["Biblioteca", "Manuale electronice de specialitate și cultură generală.", "#biblioteca"],
  ["Activități extracurriculare", "Cercuri, sport și evenimente.", "#activitati"],
];

export default function Elevi() {
  return (
    <>
      <PaginaHero cale="Elevi" titlu="Pentru elevi" text="Orarul, consiliul elevilor, biblioteca și activitățile extracurriculare, într-un singur loc." />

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
          <div id="orar" className="bg-white rounded-2xl p-8 flex flex-col gap-3 scroll-mt-6">
            <h2 className="text-2xl text-brand">Orarul</h2>
            <p className="leading-relaxed">Orarul lecțiilor pentru toate grupele, pe filiale.</p>
            <p className="text-[15px] text-brand-muted">[Orarul în vigoare – de încărcat]</p>
          </div>
          <div id="consiliul-elevilor" className="bg-white rounded-2xl p-8 flex flex-col gap-3 scroll-mt-6">
            <h2 className="text-2xl text-brand">Consiliul elevilor</h2>
            <p className="leading-relaxed">Elevii aleși de colegi organizează campanii, concursuri și evenimente și participă la ședințele cu administrația. Reprezentantul școlii în Consiliul Național al Elevilor se alege prin vot.</p>
            <p className="text-[15px] text-brand-muted">[Planul de activitate 2025–2026 – de încărcat]</p>
          </div>
          <div id="biblioteca" className="bg-white rounded-2xl p-8 flex flex-col gap-3.5 scroll-mt-6">
            <h2 className="text-2xl text-brand">Biblioteca</h2>
            <a href="#" className="font-extrabold text-[17px]">Manuale la disciplinele de specialitate →</a>
            <a href="#" className="font-extrabold text-[17px]">Manuale la disciplinele de cultură generală →</a>
          </div>
          <div id="activitati" className="bg-white rounded-2xl p-8 flex flex-col gap-3 scroll-mt-6">
            <h2 className="text-2xl text-brand">Activități extracurriculare</h2>
            <p className="leading-relaxed">Robotică, educație pentru media, bazele legislației rutiere, volei, tenis de masă și dansuri.</p>
          </div>
        </div>
      </section>
    </>
  );
}
