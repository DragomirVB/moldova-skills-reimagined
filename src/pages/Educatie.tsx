import { Link } from "react-router-dom";
import { PaginaHero } from "../components/Layout";

const SECTIUNI = [
  ["#echipa", "Echipa managerială"],
  ["#sectii", "Secții"],
  ["#catedre", "Catedre"],
  ["#planuri", "Planuri de studii"],
  ["#incluziva", "Educație incluzivă"],
  ["#metodico", "Consiliul metodico-științific"],
  ["#consiliul-etica", "Consiliul de etică"],
  ["#comisia-etica", "Comisia de etică"],
  ["#psiholog", "Psiholog"],
  ["#psihopedagog", "Psihopedagog"],
];

const SECTII = [
  ["Secția de instruire practică și producție", "Organizează instruirea practică în atelierele școlii și stagiile de practică la agenții economici."],
  ["Secția didactică", "Coordonează procesul de studii: planurile, orarul, evidența rezultatelor și examenele."],
  ["Învățământul dual", "Formare împreună cu companiile partenere: elevii învață la școală și lucrează la agentul economic."],
];

const CATEDRE = [
  ["Discipline de cultură generală", "Limbi, matematică, științe, istorie"],
  ["Poligrafie și TIC", "Tipografie, broșare, operatori calculatoare"],
  ["Mecatronică", "Auto, sudură, electrotehnică, sisteme de pază"],
];

const STRUCTURI = [
  ["incluziva", "Educație incluzivă", "Sprijin pentru elevii cu cerințe educaționale speciale, ca fiecare elev să poată învăța și obține o calificare."],
  ["metodico", "Consiliul metodico-științific", "Coordonează activitatea metodică a catedrelor, formarea continuă a cadrelor didactice și elaborarea materialelor didactice."],
  ["consiliul-etica", "Consiliul de etică", "Veghează la respectarea Codului de etică al cadrului didactic în instituție."],
  ["comisia-etica", "Comisia de etică", "Examinează sesizările privind încălcarea normelor de etică."],
  ["psiholog", "Psiholog", "Consiliere individuală și activități de grup pentru elevi."],
  ["psihopedagog", "Psihopedagog", "Sprijin psihopedagogic pentru elevi, părinți și cadre didactice."],
];

function DeCompletat({ children }: { children: string }) {
  return <p className="text-[15px] text-brand-muted">[{children} – de completat]</p>;
}

export default function Educatie() {
  return (
    <>
      <PaginaHero cale="Educație" titlu="Educație" text="Cum este organizat procesul educațional: echipa managerială, secțiile, catedrele și serviciile de sprijin pentru elevi." />

      <nav aria-label="Secțiuni" className="border-b border-brand-light">
        <div className="max-w-site mx-auto px-6 py-4 flex flex-wrap gap-2.5 font-bold text-[15px]">
          {SECTIUNI.map(([h, t]) => (
            <a key={h} href={h} className="border-2 border-brand-light px-4 py-2 rounded-full">{t}</a>
          ))}
        </div>
      </nav>

      <section id="echipa" className="max-w-site mx-auto px-6 py-16 flex flex-col gap-7">
        <h2 className="text-4xl text-brand">Echipa managerială</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {["Director", "Director adjunct pentru instruire și educație", "Director adjunct pentru instruire și producere", "Director adjunct pentru gospodărie"].map((f) => (
            <div key={f} className="border-2 border-brand-light rounded-2xl p-6 flex flex-col gap-2">
              <span className="text-sm font-extrabold text-brand-muted">{f.toUpperCase()}</span>
              <span className="text-lg font-extrabold text-brand">[Nume Prenume]</span>
              <span className="text-[15px] text-brand-muted">[telefon, e-mail]</span>
            </div>
          ))}
        </div>
      </section>

      <section id="sectii" className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-7">
          <h2 className="text-4xl text-brand">Secții</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {SECTII.map(([t, d]) => (
              <div key={t} className="bg-white rounded-2xl p-7 flex flex-col gap-3">
                <h3 className="text-xl text-brand">{t}</h3>
                <p className="leading-relaxed">{d}</p>
                <DeCompletat>Șeful secției și contactele</DeCompletat>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="catedre" className="max-w-site mx-auto px-6 py-16 flex flex-col gap-7">
        <h2 className="text-4xl text-brand">Catedre</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {CATEDRE.map(([t, d]) => (
            <div key={t} className="border-2 border-brand-light rounded-2xl p-7 flex flex-col gap-3">
              <h3 className="text-xl text-brand">{t}</h3>
              <p className="text-[15px] leading-relaxed">{d}</p>
              <dl className="text-[15px] leading-relaxed grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                <dt className="font-extrabold">Șef catedră:</dt><dd>[Nume Prenume]</dd>
                <dt className="font-extrabold">Contacte:</dt><dd>[telefon, e-mail]</dd>
                <dt className="font-extrabold">Membri:</dt><dd>[număr]</dd>
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section id="planuri" className="bg-brand-light">
        <div className="max-w-site mx-auto px-6 py-14 flex flex-wrap gap-6 items-center justify-between">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="text-3xl text-brand">Planuri de studii</h2>
            <p className="leading-relaxed">Planurile de învățământ pentru fiecare meserie, pe ani de studii.</p>
            <DeCompletat>Planurile de studii (PDF)</DeCompletat>
          </div>
          <Link to="/meserii" className="bg-brand text-white hover:text-white px-6 py-3.5 rounded-lg font-extrabold">Vezi meseriile</Link>
        </div>
      </section>

      <section className="max-w-site mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {STRUCTURI.map(([id, t, d]) => (
          <div key={id} id={id} className="border-2 border-brand-light rounded-2xl p-7 flex flex-col gap-3 scroll-mt-6">
            <h2 className="text-2xl text-brand">{t}</h2>
            <p className="leading-relaxed">{d}</p>
            <DeCompletat>{id === "psiholog" || id === "psihopedagog" ? "Numele, programul de consultații și cabinetul" : "Componența și regulamentul"}</DeCompletat>
          </div>
        ))}
      </section>
    </>
  );
}
