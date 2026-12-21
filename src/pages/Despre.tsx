import { Link } from "react-router-dom";
import { PaginaHero } from "../components/Layout";
import Organigrama from "../components/Organigrama";

const ISTORIC = [
  ["1981", "Înființată ca Școala Tehnică nr. 19, pentru uzina de televizoare „Alfa”."],
  ["1984", "Reorganizată în Școala Tehnică Profesională nr. 87."],
  ["1997", "Devine Școala Profesională Polivalentă nr. 6."],
  ["2003", "Primește statutul de Școala Profesională nr. 6, mun. Chișinău."],
  ["2005", "Absoarbe Școala de Meserii nr. 1 din Chișinău."],
  ["2015", "Absoarbe Școala Profesională Răzeni și Școala de Meserii nr. 2."],
  ["2022", "8 programe de formare primesc certificate de evaluare externă ANACEC."],
];

const SECTIUNI = [
  ["#istoric", "Istoric"], ["#misiune", "Misiune și viziune"], ["#mesaj", "Mesajul directorului"],
  ["#programe", "Programe de formare profesională"], ["#organigrama", "Organigrama"],
];

const PROGRAME = [
  ["2022", "4 programe de formare profesională"],
  ["2023", "8 programe de formare profesională"],
];

export default function Despre() {
  return (
    <>
      <PaginaHero cale="Despre noi" titlu="Despre noi" text="Din 1981 pregătim muncitori calificați pentru economia Republicii Moldova, în două filiale din Chișinău." />

      <nav aria-label="Secțiuni" className="border-b border-brand-light">
        <div className="max-w-site mx-auto px-6 py-4 flex flex-wrap gap-2.5 font-bold text-[15px]">
          {SECTIUNI.map(([h, t]) => (
            <a key={h} href={h} className="border-2 border-brand-light px-4 py-2 rounded-full">{t}</a>
          ))}
        </div>
      </nav>

      <section id="istoric" className="max-w-site mx-auto px-6 py-20 flex flex-wrap gap-12">
        <div className="flex-[1_1_440px] flex flex-col gap-5">
          <span className="font-extrabold text-brand-cyan tracking-[2px] text-sm">ISTORIA INSTITUȚIEI</span>
          <h2 className="text-4xl text-brand">Peste 45 de ani de învățământ profesional</h2>
          <p className="text-[17px] leading-relaxed">Școala a fost înființată la 9 martie 1981 ca Școala Tehnică nr. 19, pentru pregătirea muncitorilor calificați pentru uzina de televizoare „Alfa”. De-a lungul anilor a preluat alte trei școli din Chișinău și Răzeni și astăzi activează în două filiale: Buiucani și Centru.</p>
          <img src="/img/cladire_buiucani.jpg" alt="Clădirea Școlii Profesionale nr. 6, filiala Buiucani" className="w-full rounded-2xl object-cover" />
        </div>
        <ol className="flex-[1_1_520px] border-l-[3px] border-brand-light">
          {ISTORIC.map(([an, text]) => (
            <li key={an} className="relative pl-7 pb-6">
              <span className="absolute -left-[10px] top-1 w-4 h-4 rounded-full bg-brand-cyan border-[3px] border-white" aria-hidden="true" />
              <div className="font-extrabold text-brand text-xl">{an}</div>
              <div className="leading-relaxed">{text}</div>
            </li>
          ))}
        </ol>
      </section>

      <section id="misiune" className="bg-brand-light">
        <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-9 flex flex-col gap-3.5">
            <h2 className="text-3xl text-brand">Misiunea</h2>
            <p className="text-[17px] leading-relaxed">Să oferim elevilor posibilitatea de a-și contura personalitatea, de a-și exprima opiniile și de a se afirma, deschizând calea valorilor autentice, în spiritul tradițiilor Școlii Profesionale nr. 6.</p>
          </div>
          <div className="bg-white rounded-2xl p-9 flex flex-col gap-3.5">
            <h2 className="text-3xl text-brand">Viziunea</h2>
            <p className="text-[17px] leading-relaxed">Formarea unui absolvent educat și instruit, capabil de inserție profesională și socială rapidă, cu o mare putere de adaptare la schimbările impuse de ritmul rapid al societății.</p>
          </div>
        </div>
      </section>

      <section id="mesaj" className="max-w-site mx-auto px-6 py-20 flex flex-wrap gap-12 items-center">
        <div className="w-[280px] aspect-[3/4] rounded-2xl bg-brand-light flex items-center justify-center text-brand font-bold">Foto director</div>
        <div className="flex-[1_1_520px] flex flex-col gap-4">
          <span className="font-extrabold text-brand-cyan tracking-[2px] text-sm">MESAJUL DIRECTORULUI</span>
          <p className="text-2xl leading-relaxed font-medium">[Mesajul directorului – de primit de la conducerea școlii.]</p>
          <span className="font-extrabold text-brand">[Nume Prenume], director</span>
        </div>
      </section>

      <section id="programe" className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-7">
          <h2 className="text-4xl text-brand">Programe de formare profesională</h2>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
            {PROGRAME.map(([an, t]) => (
              <div key={an} className="bg-white border-2 border-brand rounded-2xl p-7 flex flex-col gap-1">
                <span className="text-sm font-extrabold text-brand-muted">ANUL {an}</span>
                <span className="text-2xl font-extrabold text-brand">{t}</span>
              </div>
            ))}
          </div>
          <Link to="/meserii" className="font-extrabold">Vezi toate meseriile →</Link>
        </div>
      </section>

      <section id="organigrama" className="bg-white">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-8">
          <h2 className="text-4xl text-brand">Organigrama instituției</h2>
          <Organigrama />
        </div>
      </section>
    </>
  );
}
