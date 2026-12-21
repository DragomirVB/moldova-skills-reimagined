import { useState } from "react";
import { PaginaHero } from "../components/Layout";
import { CONTACT, POSTURI_VACANTE, STIRI } from "../data/continut";

const CATEGORII = ["Toate", "Admitere", "Proiecte", "Evenimente", "Anunțuri", "Posturi vacante"];

export default function Noutati() {
  const [cat, setCat] = useState("Toate");
  const stiri = STIRI.filter((s) => cat === "Toate" || s.cat === cat);

  return (
    <>
      <PaginaHero cale="Noutăți" titlu="Noutăți" text="Evenimente, proiecte, concursuri, anunțuri și posturi vacante." />
      <section className="max-w-site mx-auto px-6 pt-12 pb-20 flex flex-col gap-8">
        <div role="group" aria-label="Filtru categorii" className="flex flex-wrap gap-2 font-bold text-[15px]">
          {CATEGORII.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`px-4 py-2.5 rounded-full border-2 ${cat === c ? "bg-brand text-white border-brand" : "bg-white border-brand-light"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {stiri.map((s) => (
            <article key={s.titlu} className="flex flex-col gap-3">
              {s.img ? (
                <img src={s.img} alt="" className="w-full aspect-[16/10] object-cover rounded-2xl" />
              ) : (
                <div className="w-full aspect-[16/10] rounded-2xl bg-brand-light flex items-center justify-center text-brand font-extrabold text-xl">{s.cat}</div>
              )}
              <div className="flex gap-3 text-sm font-bold">
                <span className="text-brand">{s.cat}</span>
                <span className="text-brand-muted">{s.data}</span>
              </div>
              <h3 className="text-xl leading-snug">{s.titlu}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="posturi-vacante" className="bg-brand-tint">
        <div className="max-w-site mx-auto px-6 py-16 flex flex-col gap-6">
          <h2 className="text-4xl text-brand">Posturi vacante</h2>
          {POSTURI_VACANTE.map((p) => (
            <div key={p.titlu} className="bg-white border-2 border-brand-light rounded-2xl p-8 flex flex-wrap gap-8 justify-between">
              <div className="flex-[1_1_560px] flex flex-col gap-3">
                <span className="text-sm font-extrabold text-brand bg-brand-light self-start px-2.5 py-1 rounded-md">Anunț · {p.data}</span>
                <h3 className="text-2xl">{p.titlu}</h3>
                <p className="leading-relaxed">{p.text}</p>
              </div>
              <div className="flex-[0_1_320px] bg-brand-tint rounded-xl p-6 text-[15px] leading-relaxed">
                <strong>Cum aplici</strong><br />Trimite CV-ul la <a href={`mailto:${CONTACT.email}`} className="break-all">{CONTACT.email}</a>, sună la {CONTACT.telefoane[0]} sau vino la str. Alba Iulia 75/7.
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
