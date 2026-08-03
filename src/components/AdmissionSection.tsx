import { motion } from "framer-motion";
import { CalendarDays, FileText, Users, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Depune dosarul",
    description: "Completează formularul online sau depune actele la sediul școlii.",
  },
  {
    icon: Users,
    step: "02",
    title: "Interviu de admitere",
    description: "Participă la o discuție scurtă cu echipa noastră.",
  },
  {
    icon: CalendarDays,
    step: "03",
    title: "Începe studiile",
    description: "Bun venit în comunitatea ȘP Nr. 6!",
  },
];

const AdmissionSection = () => {
  return (
    <section id="admitere" className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-circuit-tile opacity-[0.06]" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-bright mb-3">
              Admitere 2026
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight mb-4">
              Înscrierea este deschisă
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              Depune dosarul online sau la sediul nostru. Locurile sunt
              limitate — asigură-ți un loc în programul dorit.
            </p>

            <a
              href="#contacte"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover:bg-brand-deep transition-colors"
            >
              Înscrie-te acum!
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Right: Steps */}
          <div className="space-y-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                  className="flex gap-5 items-start"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary flex items-center justify-center ring-2 ring-brand-cyan/40">
                    <Icon size={20} className="text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-accent tracking-wider">
                      PASUL {s.step}
                    </span>
                    <h3 className="text-base font-bold text-foreground mt-1">
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {s.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionSection;
