import { Link } from "react-router-dom";
import { PaginaHero } from "../components/Layout";
import { CONTACT } from "../data/continut";

const ISTORIC = [
  ["1981", "Înființată ca Școala Tehnică nr. 19, pentru uzina de televizoare „Alfa”."],
  ["1984", "Reorganizată în Școala Tehnică Profesională nr. 87."],
  ["1997", "Devine Școala Profesională Polivalentă nr. 6."],
  ["2003", "Primește statutul de Școala Profesională nr. 6, mun. Chișinău."],
  ["2005", "Absoarbe Școala de Meserii nr. 1 din Chișinău."],
  ["2015", "Absoarbe Școala Profesională Răzeni și Școala de Meserii nr. 2."],
  ["2022", "8 programe de formare primesc certificate de evaluare externă ANACEC."],
];

type Item = { t: string; sub?: string[] };
const ORGANIGRAMA: { titlu: string; items: Item[] }[] = [
  { titlu: "Servicii de suport", items: [{ t: "Consiliul de etică" }, { t: "Psiholog" }, { t: "Psihopedagog" }, { t: "Asistent medical" }, { t: "Bibliotecar" }, { t: "Administrator bază de date" }] },
  { titlu: "Director adjunct pentru instruire și educație", items: [{ t: "Șef secție didactică" }, { t: "Catedre metodice", sub: ["Personal didactic", "Diriginți"] }, { t: "Pedagogi sociali" }, { t: "Consiliul elevilor" }] },
  { titlu: "Director adjunct pentru instruire și producere", items: [{ t: "Șef secție practică", sub: ["Maiștri-instructori"] }, { t: "Catedre metodice", sub: ["Personal didactic"] }] },
  { titlu: "Director adjunct pentru gospodărie", items: [{ t: "Administratori blocuri" }, { t: "Șef cămin" }, { t: "Șef depozit" }, { t: "Șef cantină" }] },
  { titlu: "Servicii financiare și administrative", items: [{ t: "Contabil-șef", sub: ["Contabili-casieri", "Economist"] }, { t: "Jurist" }, { t: "Specialist serviciu personal", sub: ["Arhivar"] }, { t: "Secretariat" }, { t: "Inspector de securitate" }] },
];

const SECTIUNI = [
  ["#istoric", "Istoric"], ["#misiune", "Misiune și viziune"], ["#mesaj", "Mesajul directorului"], ["#organigrama", "Organigrama"],
  ["#catedre", "Catedre metodice"], ["#structuri", "Consilii și sindicat"], ["#posturi", "Posturi vacante"],
];

function Linie({ className = "" }: { className?: string }) {
  return <div className={`bg-brand ${className}`} aria-hidden="true" />;
}

export default function Despre() {
  return (
    <>
      <PaginaHero cale="Despre noi" titlu="Despre noi" text="Din 1981 pregătim muncitori calificați pentru economia Republicii Moldova. Două filiale în Chișinău, 16 programe de formare profesională." />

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

      <section id="organigrama" className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-8">
          <h2 className="text-4xl text-brand">Organigrama instituției</h2>
          <div className="flex flex-col items-center">
            <div className="bg-white border-2 border-brand-light rounded-xl px-6 py-3 font-bold text-brand">Ministerul Educației și Cercetării</div>
            <Linie className="w-0.5 h-6" />
            <div className="flex flex-wrap justify-center items-center gap-y-3">
              <div className="bg-white border-2 border-brand rounded-xl px-5 py-3.5 font-bold text-brand w-52 text-center">Consiliul profesoral</div>
              <Linie className="hidden md:block w-10 h-0.5" />
              <div className="bg-brand text-white rounded-2xl px-12 py-5 font-extrabold text-2xl mx-4 md:mx-0">Director</div>
              <Linie className="hidden md:block w-10 h-0.5" />
              <div className="bg-white border-2 border-brand rounded-xl px-5 py-3.5 font-bold text-brand w-52 text-center">Consiliul de administrație</div>
            </div>
            <Linie className="w-0.5 h-5" />
            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-brand-cyan text-brand-ink rounded-full px-4 py-2 font-bold text-sm">Comisia de Evaluare Internă și Asigurare a Calității</span>
              <span className="bg-brand-cyan text-brand-ink rounded-full px-4 py-2 font-bold text-sm">Control intern managerial</span>
            </div>
            <Linie className="w-0.5 h-6" />
            <div className="hidden lg:block w-full px-[10%]"><Linie className="h-0.5" /></div>
            <div className="w-full grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ORGANIGRAMA.map((col) => (
                <div key={col.titlu} className="flex flex-col items-center">
                  <Linie className="hidden lg:block w-0.5 h-5" />
                  <div className="w-full bg-white rounded-2xl overflow-hidden border-2 border-brand-light">
                    <div className="bg-brand-dark text-white px-4 py-3.5 font-extrabold text-[15px] leading-snug min-h-[58px] flex items-center">{col.titlu}</div>
                    <ul className="p-3 flex flex-col gap-1.5">
                      {col.items.map((it) => (
                        <li key={it.t} className="flex flex-col gap-1">
                          <span className="bg-brand-tint rounded-lg px-2.5 py-2 font-bold text-sm text-brand">{it.t}</span>
                          {it.sub?.map((s) => (
                            <span key={s} className="ml-3.5 border-l-2 border-brand-cyan px-2.5 py-1 text-[13px] font-medium">{s}</span>
                          ))}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden lg:block w-full px-[10%]"><div className="h-5 border-x-2 border-b-2 border-brand rounded-b-lg" /></div>
            <Linie className="w-0.5 h-5" />
            <div className="bg-brand-cyan text-brand-ink rounded-2xl px-16 py-4 font-extrabold text-2xl">Elevi</div>
            <div className="w-0.5 h-5 bg-brand-light" aria-hidden="true" />
            <div className="bg-white border-2 border-dashed border-brand rounded-xl px-7 py-3 font-bold text-brand">Agenți economici · parteneri sociali</div>
          </div>
        </div>
      </section>

      <section id="catedre" className="max-w-site mx-auto px-6 py-20 flex flex-col gap-7">
        <h2 className="text-4xl text-brand">Catedre metodice</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            ["Mecatronică", "Auto, sudură, electrotehnică, sisteme de pază"],
            ["Poligrafie și TIC", "Tipografie, broșare, operatori calculatoare"],
            ["Discipline de cultură generală", "Limbi, matematică, științe, istorie"],
            ["Dirigenție", "Activitatea educativă a grupelor"],
          ].map(([t, d]) => (
            <div key={t} className="border-2 border-brand-light rounded-2xl p-6 flex flex-col gap-2">
              <h3 className="text-lg text-brand">{t}</h3>
              <p className="text-[15px] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="structuri" className="bg-brand-light">
        <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h3 className="text-2xl text-brand">Comitetul sindical</h3>
            <p className="text-[15px] leading-relaxed"><strong>Președinte:</strong> Evstafiev Svetlana<br /><strong>Membri:</strong> Gamurari Svetlana, Narolschi Ana, Țurcanu Violeta, Savin Tatiana, Josan Dumitru, Stratan Silvia<br /><strong>Comisia de cenzori:</strong> Chircioglo Diana, Buga Valentina</p>
          </div>
          <div className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h3 className="text-2xl text-brand">Consiliul de etică</h3>
            <p className="text-[15px] leading-relaxed">[Componența și regulamentul Consiliului de etică – de completat.]</p>
          </div>
          <div className="bg-white rounded-2xl p-8 flex flex-col gap-3">
            <h3 className="text-2xl text-brand">Consiliul elevilor</h3>
            <p className="text-[15px] leading-relaxed">Reprezintă elevii în fața administrației și organizează activități, campanii și ședințe lunare.</p>
            <Link to="/elevi" className="font-extrabold">Pagina elevilor →</Link>
          </div>
        </div>
      </section>

      <section id="posturi" className="max-w-site mx-auto px-6 py-20 flex flex-col gap-6">
        <h2 className="text-4xl text-brand">Posturi vacante</h2>
        <div className="border-2 border-brand-light rounded-2xl p-8 flex flex-wrap gap-8 justify-between">
          <div className="flex-[1_1_560px] flex flex-col gap-3">
            <span className="text-sm font-extrabold text-brand bg-brand-light self-start px-2.5 py-1 rounded-md">Anunț · [data]</span>
            <h3 className="text-2xl">Maistru-instructor, profesor discipline de specialitate</h3>
            <p className="leading-relaxed">Meseriile: electrician-electronist auto, mecanic auto, electrogazosudor-montator, electromontator utilaje electrice, electromontator sisteme de pază, montator dispozitive radioelectronice. Cerințe: studii medii de specialitate sau superioare în domeniu, de preferat minim 1 an de experiență, cunoașterea limbii de stat.</p>
          </div>
          <div className="flex-[0_1_320px] bg-brand-tint rounded-xl p-6 text-[15px] leading-relaxed">
            <strong>Cum aplici</strong><br />Trimite CV-ul la <a href={`mailto:${CONTACT.email}`} className="break-all">{CONTACT.email}</a>, sună la {CONTACT.telefoane[0]} sau vino la str. Alba Iulia 75/7.
          </div>
        </div>
      </section>
    </>
  );
}
