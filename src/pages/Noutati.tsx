import { useState } from "react";
import { PaginaHero } from "../components/Layout";
import { STIRI } from "../data/continut";

const CATEGORII = ["Toate", "Admitere", "Proiecte", "Evenimente", "Anunțuri"];

export default function Noutati() {
  const [cat, setCat] = useState("Toate");
  const stiri = STIRI.filter((s) => cat === "Toate" || s.cat === cat);

  return (
    <>
      <PaginaHero cale="Noutăți" titlu="Noutăți" text="Evenimente, proiecte, concursuri și anunțuri din viața școlii." />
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
    </>
  );
}
