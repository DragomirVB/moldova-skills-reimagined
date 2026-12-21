import { Link } from "react-router-dom";
import { CONTACT } from "../data/continut";

const PASI = [
  ["Alege meseria", "Vezi programele de 2 și 3 ani și cele duale."],
  ["Pregătește actele", "Actul de studii, actul de identitate, 6 fotografii și celelalte documente din listă."],
  ["Depune online", "Completezi cererea pe platforma eadmitere.sime.md."],
  ["Urmărește rezultatele", "Îți vezi rezultatul în contul de pe e-Admitere sau la comisia de admitere."],
];

const ACTE = [
  "Actul de studii, în original",
  "Certificatul de naștere / buletinul de identitate (original și copie)",
  "6 fotografii color, 3×4 cm",
  "Documentul ce atestă domiciliul permanent al unui părinte / tutore",
  "Certificatul despre componența familiei",
  "Pentru copiii cu dizabilitate: certificatul Comisiei de expertiză medicală",
  "Pentru copiii rămași fără ocrotire părintească: adeverința organului de tutelă sau hotărârea judecății",
  "Dacă e cazul: actul care confirmă participarea unui părinte la acțiunile militare din 1992, Afganistan sau Cernobîl; confirmarea apartenenței la familii de romi; extrasul din carnetul de muncă",
];

const INTREBARI = [
  ["Pot veni după clasa a IX-a?", "Da, programele de 2 și 3 ani sunt pentru absolvenții de gimnaziu."],
  ["Studiile sunt gratuite?", "[De confirmat de școală: locuri cu finanțare de la buget și bursă.]"],
  ["Unde fac practica?", "În atelierele școlii și la agenții economici parteneri."],
  ["Pot depune actele la școală?", "Comisia de admitere te ajută să completezi cererea pe e-Admitere."],
];

export default function Admitere() {
  return (
    <>
      <section className="bg-brand text-white relative overflow-hidden">
        <img src="/img/decor.svg" alt="" aria-hidden="true" className="absolute -right-48 -top-32 w-[700px] opacity-20 pointer-events-none" />
        <div className="relative max-w-site mx-auto px-6 py-14 flex flex-wrap gap-8 items-center justify-between">
          <div className="flex-[1_1_560px] flex flex-col gap-4">
            <span className="text-sm text-brand-light font-bold"><Link to="/" className="text-brand-light">Acasă</Link> / Admitere</span>
            <h1 className="text-4xl md:text-6xl leading-tight">Admiterea 2026–2027</h1>
            <p className="text-lg md:text-xl font-medium leading-relaxed text-brand-light">Alege o meserie. Construiește-ți viitorul! Programe de 2 sau 3 ani și în sistem dual. Dosarele se depun online.</p>
          </div>
          <a href={CONTACT.eAdmitere} className="bg-brand-cyan text-brand-ink hover:text-brand-ink px-8 py-5 rounded-lg font-extrabold text-lg">Depune dosarul pe e-Admitere</a>
        </div>
      </section>

      <section id="pasi" className="max-w-site mx-auto px-6 py-16 flex flex-col gap-7">
        <h2 className="text-4xl text-brand">Cum te înscrii, în 4 pași</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PASI.map(([t, d], i) => (
            <li key={t} className="border-2 border-brand-light rounded-2xl p-6 flex flex-col gap-2.5">
              <span className="text-4xl font-extrabold text-brand-cyan">{i + 1}</span>
              <h3 className="text-lg">{t}</h3>
              <p className="text-[15px] leading-relaxed">{d}</p>
              {i === 0 && <Link to="/meserii" className="font-extrabold">Vezi meseriile →</Link>}
            </li>
          ))}
        </ol>
      </section>

      <section id="acte" className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-wrap gap-10">
          <div className="flex-[1_1_560px] flex flex-col gap-4">
            <h2 className="text-3xl text-brand">Actele necesare</h2>
            <ul className="list-disc pl-5 leading-loose">
              {ACTE.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
          <div className="flex-[0_1_380px] flex flex-col gap-5">
            <div id="comisia" className="bg-white rounded-2xl p-7 flex flex-col gap-2.5 scroll-mt-6">
              <h3 className="text-xl text-brand">Comisia de admitere</h3>
              <p className="leading-loose">Luni – sâmbătă: 8:00 – 16:30<br />Pauză: 12:00 – 12:30<br />Duminică: zi de odihnă</p>
              <p className="leading-loose">str. Alba Iulia 75/7<br />{CONTACT.telefoane.join(" · ")}</p>
            </div>
            <div id="camin" className="bg-brand-dark text-white rounded-2xl p-7 flex flex-col gap-2.5 scroll-mt-6">
              <h3 className="text-xl text-brand-cyan">Cămin pentru elevi</h3>
              <p className="leading-relaxed">Elevii din afara Chișinăului primesc loc în cămin. Facilități: bursă, prânz gratuit, cursuri opționale și secții sportive.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="documente" className="max-w-site mx-auto px-6 py-16 flex flex-col gap-6">
        <h2 className="text-3xl text-brand">Documente de admitere</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {["Regulamentul de organizare și desfășurare a admiterii [ediția în vigoare]", "Planul de înmatriculare 2026 [de încărcat]"].map((d) => (
            <a key={d} href="#" className="border-2 border-brand-light rounded-xl px-6 py-5 flex justify-between gap-4 font-bold text-brand-ink">
              <span>{d}</span><span className="text-brand-cyan">PDF</span>
            </a>
          ))}
          <div className="md:col-span-2 bg-brand-tint rounded-xl px-6 py-5 text-[15px] leading-relaxed">
            <strong>Rezultatele admiterii</strong> nu se publică pe site cu numele candidaților. Fiecare candidat își vede statutul în contul personal de pe e-Admitere sau la comisia de admitere, iar pe site apar doar numărul de locuri ocupate și libere pe fiecare meserie.
          </div>
        </div>
      </section>

      <section id="intrebari" className="bg-brand-light">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-5">
          <h2 className="text-3xl text-brand">Întrebări frecvente</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {INTREBARI.map(([q, a]) => (
              <div key={q} className="bg-white rounded-xl p-6 flex flex-col gap-2">
                <h3 className="text-lg">{q}</h3>
                <p className="text-[15px] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
