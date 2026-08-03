import { motion } from "framer-motion";
import { Zap, Hammer, Printer, ChefHat, Wrench, Monitor, Settings, BookOpen } from "lucide-react";

const programs = [
  {
    icon: Zap,
    title: "Electrician",
    description: "Instalații electrice, sisteme automatizate și echipamente industriale.",
    duration: "3 ani",
  },
  {
    icon: Hammer,
    title: "Tâmplar",
    description: "Prelucrarea lemnului, mobilier și tehnici moderne de construcție.",
    duration: "3 ani",
  },
  {
    icon: Printer,
    title: "Tipograf",
    description: "Print digital și offset, broșare și design grafic de bază.",
    duration: "3 ani",
  },
  {
    icon: ChefHat,
    title: "Bucătar",
    description: "Artă culinară, nutriție și management în alimentație publică.",
    duration: "3 ani",
  },
  {
    icon: Monitor,
    title: "Operator calculatoare",
    description: "Introducere date, sisteme informatice și echipamente digitale.",
    duration: "2 ani",
  },
  {
    icon: Wrench,
    title: "Lăcătuș",
    description: "Prelucrare metale, sudură și reparații echipamente mecanice.",
    duration: "3 ani",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProgramsSection = () => {
  return (
    <section id="programe" className="py-20 lg:py-28 bg-brand-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-bright mb-3">
            Educație practică
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            Programele noastre
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Specialități acreditate cu focus pe competențe practice și
            integrare pe piața muncii.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                variants={cardVariants}
                className="group relative bg-card rounded-xl border border-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-brand-cyan transition-colors">
                  <Icon size={20} className="text-primary" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2">
                  {program.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {program.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-brand-bright bg-secondary px-3 py-1 rounded-full">
                    {program.duration}
                  </span>
                  <a
                    href="#"
                    className="text-sm font-medium text-brand-bright hover:text-brand-mid transition-colors"
                  >
                    Detalii →
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
