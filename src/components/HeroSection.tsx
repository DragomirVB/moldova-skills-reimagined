import { motion } from "framer-motion";
import { ArrowRight, Cpu, FlaskConical, Briefcase, Target } from "lucide-react";

const stats = [
  { value: "500+", label: "Absolvenți" },
  { value: "12", label: "Specialități" },
  { value: "95%", label: "Angajare" },
];

const pillars = [
  { icon: Target, label: "Specializări relevante" },
  { icon: FlaskConical, label: "Laboratoare moderne" },
  { icon: Briefcase, label: "Practică în companii" },
  { icon: Cpu, label: "Tehnologie modernă" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[88vh] flex items-center bg-hero overflow-hidden">
      {/* Circuit pattern (brand book) */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-[0.14]" />

      {/* Cyan glow */}
      <div
        className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/4 rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, hsl(184 89% 48% / 0.45) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 pt-28 pb-16">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-sm font-bold tracking-widest uppercase text-brand-cyan mb-4"
            >
              IP Școala Profesională Nr. 6, Chișinău
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-primary-foreground mb-6 uppercase"
            >
              Învățăm pentru{" "}
              <span className="text-gradient-hero">viitor</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-lg text-brand-pale/85 max-w-xl mb-8"
            >
              Educație practică, tehnologie modernă, oportunități reale.
              Învață meserii căutate și construiește-ți o carieră solidă.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-3 mb-9"
            >
              {pillars.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-pale/80"
                >
                  <Icon size={16} className="text-brand-cyan" />
                  {label}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#admitere"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-brand-cyan text-brand-ink font-bold text-sm hover:bg-brand-pale transition-colors"
              >
                Înscrie-te acum!
                <ArrowRight size={16} />
              </a>
              <a
                href="#programe"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border-2 border-brand-cyan/40 text-primary-foreground font-bold text-sm hover:border-brand-cyan transition-colors"
              >
                Vezi programele
              </a>
            </motion.div>
          </div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:col-span-2 flex lg:flex-col gap-8 lg:gap-10 justify-center"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="text-center lg:text-left lg:border-l-2 lg:border-brand-cyan/40 lg:pl-5"
              >
                <div className="text-4xl lg:text-5xl font-extrabold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-brand-pale/60 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
