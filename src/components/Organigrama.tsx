import type { ReactNode } from "react";

// Organigrama instituției, după schema transmisă de școală:
// fundal alb, dreptunghiuri cu chenar albastru, săgeți de legătură.

const ALBASTRU = "#003986";

const BLOCURI = [
  { titlu: "Catedre", items: [["Discipline de cultură", "generală"], ["Poligrafie și TIC"], ["Mecatronică"], ["Alte domenii"]] },
  { titlu: "Secții", items: [["Secția de instruire", "practică și producere"], ["Secția didactică"], ["Învățământ DUAL"]] },
  { titlu: "Consilii / Comisii", items: [["Consiliul metodico-", "științific"], ["Planuri de studii"], ["Comisia de etică"], ["Alte comisii"]] },
  { titlu: "Resurse și suport", items: [["Echipă managerială"], ["Resurse financiare"], ["Resurse materiale"], ["Resurse umane"]] },
];

const LATERALE = {
  cp: ["Consiliul", "profesoral (CP)"],
  ca: ["Consiliul de", "administrație (CA)"],
  ceac: ["Comisia de evaluare și", "asigurare a calității (CEAC)"],
  cim: ["Control Intern", "Managerial (CIM)"],
  metodist: ["Metodist"],
};

function Cutie({ x, y, w, h, linii, mare = false }: { x: number; y: number; w: number; h: number; linii: string[]; mare?: boolean }) {
  const fs = mare ? 34 : 19;
  const lh = fs * 1.25;
  const start = y + h / 2 - ((linii.length - 1) * lh) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#fff" stroke={ALBASTRU} strokeWidth={3} />
      {linii.map((l, i) => (
        <text key={l} x={x + w / 2} y={start + i * lh} textAnchor="middle" dominantBaseline="middle" fontSize={fs} fontWeight={800} fill="#050A1E">
          {l}
        </text>
      ))}
    </g>
  );
}

function Sageata({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ALBASTRU} strokeWidth={3} markerEnd="url(#varf)" />;
}

function SchemaMare() {
  const bw = 270, bg = 20, bx0 = 600 - (4 * bw + 3 * bg) / 2, by = 450, bh = 250;
  const centre = BLOCURI.map((_, i) => bx0 + i * (bw + bg) + bw / 2);
  return (
    <svg viewBox="0 0 1200 900" className="w-full h-auto" role="img" aria-labelledby="org-titlu">
      <title id="org-titlu">Organigrama IP Școala Profesională nr. 6 din Chișinău</title>
      <defs>
        <marker id="varf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={ALBASTRU} />
        </marker>
      </defs>

      <rect x={300} y={10} width={600} height={90} rx={6} fill="#fff" stroke={ALBASTRU} strokeWidth={3} />
      <text x={600} y={45} textAnchor="middle" dominantBaseline="middle" fontSize={32} fontWeight={800} fill="#050A1E">Organigrama</text>
      <text x={600} y={78} textAnchor="middle" dominantBaseline="middle" fontSize={20} fontWeight={700} fill="#050A1E">IP Școala Profesională nr. 6 din Chișinău</text>

      <Cutie x={480} y={135} w={240} h={75} linii={["Director"]} mare />
      <Cutie x={60} y={130} w={300} h={85} linii={LATERALE.cp} />
      <Cutie x={840} y={130} w={300} h={85} linii={LATERALE.ca} />
      <Sageata x1={480} y1={172} x2={364} y2={172} />
      <Sageata x1={720} y1={172} x2={836} y2={172} />

      <Cutie x={40} y={255} w={330} h={90} linii={LATERALE.ceac} />
      <Cutie x={830} y={255} w={330} h={90} linii={LATERALE.cim} />
      <Sageata x1={530} y1={210} x2={374} y2={262} />
      <Sageata x1={670} y1={210} x2={826} y2={262} />

      <line x1={600} y1={210} x2={600} y2={416} stroke={ALBASTRU} strokeWidth={3} markerEnd="url(#varf)" />
      <Sageata x1={600} y1={300} x2={636} y2={300} />
      <Cutie x={640} y={270} w={170} h={60} linii={LATERALE.metodist} />

      <line x1={centre[0]} y1={420} x2={centre[3]} y2={420} stroke={ALBASTRU} strokeWidth={3} />
      {centre.map((c) => (
        <Sageata key={c} x1={c} y1={420} x2={c} y2={by - 4} />
      ))}

      <line x1={centre[0]} y1={by + bh} x2={centre[0]} y2={by + bh + 22} stroke={ALBASTRU} strokeWidth={3} />
      <line x1={centre[3]} y1={by + bh} x2={centre[3]} y2={by + bh + 22} stroke={ALBASTRU} strokeWidth={3} />
      <line x1={centre[1]} y1={by + bh} x2={centre[1]} y2={by + bh + 22} stroke={ALBASTRU} strokeWidth={3} />
      <line x1={centre[2]} y1={by + bh} x2={centre[2]} y2={by + bh + 22} stroke={ALBASTRU} strokeWidth={3} />
      <line x1={centre[0]} y1={by + bh + 22} x2={centre[3]} y2={by + bh + 22} stroke={ALBASTRU} strokeWidth={3} />
      <Sageata x1={600} y1={by + bh + 22} x2={600} y2={by + bh + 46} />
      <rect x={480} y={by + bh + 50} width={240} height={64} rx={6} fill="#fff" stroke={ALBASTRU} strokeWidth={3} />
      <text x={600} y={by + bh + 83} textAnchor="middle" dominantBaseline="middle" fontSize={28} fontWeight={800} fill="#050A1E">Elevi</text>
      <line x1={600} y1={by + bh + 114} x2={600} y2={by + bh + 134} stroke={ALBASTRU} strokeWidth={3} strokeDasharray="6 5" />
      <rect x={390} y={by + bh + 134} width={420} height={56} rx={6} fill="#fff" stroke={ALBASTRU} strokeWidth={3} strokeDasharray="10 7" />
      <text x={600} y={by + bh + 163} textAnchor="middle" dominantBaseline="middle" fontSize={19} fontWeight={800} fill="#050A1E">Agenți economici · parteneri sociali</text>

      {BLOCURI.map((b, i) => {
        const x = bx0 + i * (bw + bg);
        let y = by + 75;
        return (
          <g key={b.titlu}>
            <rect x={x} y={by} width={bw} height={bh} rx={6} fill="#fff" stroke={ALBASTRU} strokeWidth={3} />
            <text x={x + bw / 2} y={by + 38} textAnchor="middle" fontSize={24} fontWeight={800} fill="#050A1E">{b.titlu}</text>
            {b.items.map((linii) => {
              const y0 = y;
              y += linii.length * 24 + 12;
              return (
                <g key={linii.join(" ")}>
                  <circle cx={x + 24} cy={y0 - 6} r={4} fill="#050A1E" />
                  {linii.map((l, j) => (
                    <text key={l} x={x + 38} y={y0 + j * 24} fontSize={18} fontWeight={600} fill="#050A1E">{l}</text>
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function Caseta({ children, mare = false }: { children: ReactNode; mare?: boolean }) {
  return (
    <div className={`bg-white border-[3px] border-brand rounded-md px-4 py-3 text-center font-extrabold text-brand-ink ${mare ? "text-2xl" : "text-[15px]"}`}>
      {children}
    </div>
  );
}

const Jos = () => <div className="text-brand text-2xl leading-none text-center" aria-hidden="true">↓</div>;

function SchemaMica() {
  return (
    <div className="flex flex-col gap-2">
      <Caseta mare>Director</Caseta>
      <Jos />
      <div className="grid grid-cols-2 gap-2">
        <Caseta>{LATERALE.cp.join(" ")}</Caseta>
        <Caseta>{LATERALE.ca.join(" ")}</Caseta>
        <Caseta>{LATERALE.ceac.join(" ")}</Caseta>
        <Caseta>{LATERALE.cim.join(" ")}</Caseta>
      </div>
      <Caseta>{LATERALE.metodist.join(" ")}</Caseta>
      <Jos />
      <div className="grid sm:grid-cols-2 gap-2">
        {BLOCURI.map((b) => (
          <div key={b.titlu} className="bg-white border-[3px] border-brand rounded-md p-4">
            <div className="font-extrabold text-lg text-brand-ink mb-1.5">{b.titlu}</div>
            <ul className="list-disc pl-5 text-[15px] font-semibold leading-relaxed">
              {b.items.map((l) => (
                <li key={l.join(" ")}>{l.join(" ").replace("- ", "-")}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Jos />
      <Caseta mare>Elevi</Caseta>
      <div className="text-brand text-2xl leading-none text-center opacity-60" aria-hidden="true">┆</div>
      <div className="bg-white border-[3px] border-dashed border-brand rounded-md px-4 py-3 text-center font-extrabold text-brand-ink text-[15px]">
        Agenți economici · parteneri sociali
      </div>
    </div>
  );
}

export default function Organigrama() {
  return (
    <>
      <div className="hidden md:block">
        <SchemaMare />
      </div>
      <div className="md:hidden">
        <SchemaMica />
      </div>
    </>
  );
}
