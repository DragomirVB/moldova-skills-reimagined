import { Link } from "react-router-dom";
import { PaginaHero } from "../components/Layout";
import { MESERII_2_ANI, MESERII_3_ANI, MESERII_DUAL } from "../data/continut";

export default function Meserii() {
  return (
    <>
      <PaginaHero cale="Meserii" titlu="Alege-ți meseria" text="Programe de 2 sau 3 ani și învățământ dual, cu practică în ateliere și la companii partenere. Admiterea se face după clasa a IX-a." />

      <div className="max-w-site mx-auto px-6 pt-10 flex flex-wrap gap-2.5 font-bold text-[15px]">
        <a href="#trei" className="bg-brand text-white hover:text-white px-4 py-2.5 rounded-full">3 ani · 5 meserii</a>
        <a href="#doi" className="border-2 border-brand-light px-4 py-2 rounded-full">2 ani · 7 meserii</a>
        <a href="#dual" className="border-2 border-brand-light px-4 py-2 rounded-full">Învățământ dual · 4 meserii</a>
      </div>

      <section id="trei" className="max-w-site mx-auto px-6 py-12 flex flex-col gap-6">
        <h2 className="text-4xl text-brand">Meserii conexe – 3 ani</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MESERII_3_ANI.map((m) => (
            <div key={m.nume} className="border-2 border-brand-light rounded-2xl overflow-hidden flex flex-col">
              {m.img ? <img src={m.img} alt="" className="h-44 w-full object-cover" /> : <div className="h-44 bg-brand-light" />}
              <div className="p-6 flex flex-col gap-2.5">
                <span className="text-[13px] font-extrabold text-brand bg-brand-light self-start px-2.5 py-1 rounded-md">{m.durata}</span>
                <h3 className="text-lg leading-snug">{m.nume}</h3>
                <p className="text-[15px] leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="doi" className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-6">
          <h2 className="text-4xl text-brand">Meserii – 2 ani</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MESERII_2_ANI.map((m) => (
              <div key={m.nume} className="bg-white rounded-2xl p-6 flex flex-col gap-2.5">
                <span className="text-[13px] font-extrabold text-brand bg-brand-light self-start px-2.5 py-1 rounded-md">{m.durata}</span>
                <h3 className="text-lg leading-snug">{m.nume}</h3>
                <p className="text-[15px] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="dual" className="max-w-site mx-auto px-6 py-20 flex flex-wrap gap-10">
        <div className="flex-[1_1_520px] flex flex-col gap-5">
          <span className="font-extrabold text-brand-cyan tracking-[2px] text-sm">ÎNVĂȚĂMÂNT DUAL · 2 ANI</span>
          <h2 className="text-4xl text-brand">Înveți la școală și lucrezi la companie</h2>
          <ul className="list-disc pl-5 text-[17px] leading-loose">
            <li>Salariu în timp ce înveți</li>
            <li>Utilaje moderne, direct la locul de muncă</li>
            <li>Competențe cerute pe piața muncii</li>
            <li>Maiștri instructori de la întreprinderi</li>
          </ul>
          <p className="text-[15px]">Cadrul legal: <a href="https://ipt.dual.md/" className="font-extrabold">ipt.dual.md</a></p>
        </div>
        <div className="flex-[1_1_440px] grid grid-cols-2 gap-4 content-start">
          {MESERII_DUAL.map((m) => (
            <div key={m} className="bg-brand text-white rounded-xl p-5 font-extrabold text-[17px] leading-snug">{m}</div>
          ))}
        </div>
      </section>

      <section className="bg-brand">
        <div className="max-w-site mx-auto px-6 py-14 flex flex-wrap gap-6 items-center justify-between">
          <h2 className="text-3xl md:text-4xl text-white">Ai ales meseria? Depune dosarul.</h2>
          <Link to="/admitere" className="bg-brand-cyan text-brand-ink hover:text-brand-ink px-7 py-4 rounded-lg font-extrabold">Vezi pașii de admitere</Link>
        </div>
      </section>
    </>
  );
}
