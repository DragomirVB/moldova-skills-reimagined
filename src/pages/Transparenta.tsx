import { useMemo, useState } from "react";
import { PaginaHero } from "../components/Layout";
import { DOCUMENTE } from "../data/continut";

const CATEGORII = ["Toate", ...Array.from(new Set(DOCUMENTE.map((d) => d[0])))];

export default function Transparenta() {
  const [cat, setCat] = useState("Toate");
  const [q, setQ] = useState("");

  const docs = useMemo(() => {
    const cautare = q.trim().toLowerCase();
    return DOCUMENTE.filter(([c, t, an]) => (cat === "Toate" || c === cat) && (!cautare || `${t} ${an}`.toLowerCase().includes(cautare)));
  }, [cat, q]);

  return (
    <>
      <PaginaHero cale="Transparență" titlu="Transparență" text="Toate documentele publice ale instituției: statut, planuri, regulamente, rapoarte financiare și de calitate." />
      <section className="max-w-site mx-auto px-6 pt-10 pb-20 flex flex-wrap gap-8">
        <aside className="flex-[1_1_260px] lg:max-w-[300px] flex flex-col gap-5">
          <label className="flex flex-col gap-2 font-bold text-[15px]">
            Caută un document
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ex.: regulament, 2024"
              className="font-medium px-3.5 py-3 border-2 border-brand-light rounded-lg"
            />
          </label>
          <div className="flex flex-col gap-1.5">
            <span className="font-extrabold text-[15px]">Categorii</span>
            {CATEGORII.map((c) => {
              const nr = c === "Toate" ? DOCUMENTE.length : DOCUMENTE.filter((d) => d[0] === c).length;
              const activ = c === cat;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={activ}
                  onClick={() => setCat(c)}
                  className={`text-left font-bold px-3.5 py-2.5 rounded-lg ${activ ? "bg-brand text-white" : "bg-brand-tint"}`}
                >
                  {c} <span className={activ ? "opacity-70" : "text-brand-muted"}>({nr})</span>
                </button>
              );
            })}
          </div>
        </aside>
        <div className="flex-[999_1_560px] min-w-0 flex flex-col gap-3">
          {docs.map(([c, t, an]) => (
            <a key={t} href="#" className="border-2 border-brand-light rounded-xl px-5 py-4 flex flex-wrap gap-3 items-center justify-between text-brand-ink">
              <span className="flex flex-col gap-1 flex-[1_1_420px]">
                <span className="font-bold leading-snug">{t}</span>
                <span className="text-[13px] font-bold text-brand-muted">{c}</span>
              </span>
              <span className="flex gap-2.5 items-center">
                <span className="text-[13px] font-extrabold text-brand bg-brand-light px-2.5 py-1 rounded-md">{an}</span>
                <span className="font-extrabold text-brand">PDF ↓</span>
              </span>
            </a>
          ))}
          {docs.length === 0 && <p>Niciun document nu corespunde căutării.</p>}
        </div>
      </section>
    </>
  );
}
