import { useState } from "react";
import { Link } from "react-router-dom";
import { MESERII_ACASA, STIRI } from "../data/continut";

const AVANTAJE = ["Specializări relevante", "Ateliere moderne", "Practică în companii", "Oportunități reale"];

const FILTRE = ["Toate", "2 ani", "3 ani"] as const;

export default function Acasa() {
  const [filtru, setFiltru] = useState<(typeof FILTRE)[number]>("Toate");
  const meserii = MESERII_ACASA.filter((m) => filtru === "Toate" || m.durata.includes(filtru.split(" ")[0]));

  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark">
        <img
          src="/img/hero_cladire.jpg"
          alt="Clădirea Școlii Profesionale nr. 6 din Chișinău"
          className="absolute inset-0 w-full h-full object-cover object-center md:object-[20%_center]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#003986]/50 via-[#0E2244]/70 to-[#0E2244]/90 md:bg-gradient-to-r md:from-[#0E2244]/95 md:via-[#003986]/70 md:to-[#003986]/10"
          aria-hidden="true"
        />
        <div className="relative max-w-site mx-auto px-6 min-h-[560px] md:min-h-[600px] flex items-end md:items-center py-12 md:py-20">
          <div className="max-w-xl flex flex-col gap-6 text-white">
            <h1 className="text-5xl md:text-7xl leading-none text-white">
              ÎNVĂȚĂM PENTRU <span className="text-brand-cyan">VIITOR</span>
            </h1>
            <ul className="grid grid-cols-2 gap-4 font-bold">
              {AVANTAJE.map((a) => (
                <li key={a} className="flex gap-3 items-center">
                  <span className="w-3 h-3 rounded-full bg-brand-cyan shrink-0" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4 mt-2">
              <Link to="/admitere" className="bg-brand-cyan text-brand-ink hover:text-brand-ink hover:bg-white px-7 py-4 rounded-lg font-extrabold">Înscrie-te acum</Link>
              <Link to="/meserii" className="border-2 border-white text-white hover:text-brand-cyan hover:border-brand-cyan px-6 py-3.5 rounded-lg font-extrabold">Vezi meseriile</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand text-white">
        <div className="max-w-site mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["1981", "anul înființării"],
            ["16", "meserii"],
            ["4", "programe duale"],
            ["2", "filiale în Chișinău"],
          ].map(([n, t]) => (
            <div key={t}>
              <div className="text-5xl font-extrabold">{n}</div>
              <div className="text-brand-light">{t}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-site mx-auto px-6 py-20 flex flex-col gap-8">
        <div className="flex flex-wrap gap-4 justify-between items-end">
          <h2 className="text-4xl text-brand">Alege-ți meseria</h2>
          <div role="group" aria-label="Durata studiilor" className="flex gap-2 font-bold text-[15px]">
            {FILTRE.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filtru === f}
                onClick={() => setFiltru(f)}
                className={`px-4 py-2 rounded-full border-2 ${filtru === f ? "bg-brand text-white border-brand" : "border-brand-light"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {meserii.map((m) => (
            <div key={m.nume} className="border-2 border-brand-light rounded-2xl overflow-hidden flex flex-col">
              <img src={m.img} alt="" className="h-40 w-full object-cover bg-brand-light" />
              <div className="p-5 flex flex-col gap-2.5 flex-1">
                <span className="text-[13px] font-extrabold text-brand bg-brand-light self-start px-2.5 py-1 rounded-md">{m.durata}</span>
                <h3 className="text-lg leading-snug">{m.nume}</h3>
                <Link to="/meserii" className="font-extrabold text-[15px] mt-auto">Detalii →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-light">
        <div className="max-w-site mx-auto px-6 py-14 flex flex-col gap-6">
          <h2 className="text-3xl text-brand">Pentru elevi</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 font-extrabold text-xl">
            {[["Orarul", "/elevi#orar"], ["Consiliul elevilor", "/elevi#consiliul-elevilor"], ["Biblioteca", "/elevi#biblioteca"], ["Activități extracurriculare", "/elevi#activitati"]].map(([t, h]) => (
              <Link key={t} to={h} className="bg-white rounded-2xl p-7">{t} →</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-site mx-auto px-6 py-20 flex flex-col gap-8">
        <h2 className="text-4xl text-brand">Proiecte și parteneri</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["WBL-Quality MD", "Învățământ dual de calitate, lansat la Frankfurt (Oder)"],
            ["PowerUp Zone", "Locul unde elevii creează schimbarea"],
            ["Civic Lab 2.0", "Proiectul prin care a fost creat PowerUp Zone"],
          ].map(([p, t]) => (
            <div key={p} className="bg-brand-dark text-white rounded-2xl p-8 flex flex-col gap-3">
              <span className="text-brand-cyan font-extrabold">{p}</span>
              <h3 className="text-2xl">{t}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-site mx-auto px-6 pb-20 flex flex-col gap-8">
        <div className="flex justify-between items-end gap-4">
          <h2 className="text-4xl text-brand">Noutăți</h2>
          <Link to="/noutati" className="font-extrabold">Toate noutățile →</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {STIRI.slice(0, 3).map((s) => (
            <article key={s.titlu} className="flex flex-col gap-3.5">
              <img src={s.img} alt="" className="w-full aspect-[16/10] object-cover rounded-2xl bg-brand-light" />
              <span className="text-sm text-brand font-bold">{s.cat}</span>
              <h3 className="text-xl leading-snug">{s.titlu}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand relative overflow-hidden">
        <img src="/img/decor.svg" alt="" aria-hidden="true" className="absolute -left-48 -top-28 w-[700px] opacity-25 pointer-events-none" />
        <div className="relative max-w-site mx-auto px-6 py-16 flex flex-wrap gap-8 items-center justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl text-white">Înscrie-te acum!</h2>
            <p className="mt-2 text-xl md:text-2xl font-bold text-brand-cyan">Construiește-ți viitorul cu noi</p>
          </div>
          <Link to="/admitere" className="bg-brand-cyan text-brand-ink hover:text-brand-ink px-8 py-5 rounded-lg font-extrabold text-lg">Admitere 2026–2027</Link>
        </div>
      </section>
    </>
  );
}
