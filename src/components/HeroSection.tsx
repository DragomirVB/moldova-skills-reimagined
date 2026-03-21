import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "500+", label: "Absolvenți" },
  { value: "12", label: "Specialități" },
  { value: "95%", label: "Angajare" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-hero overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/4 rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, hsl(217 91% 60% / 0.4) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-sm font-medium tracking-widest uppercase text-brand-accent mb-4"
            >
              IP Școala Profesională Nr. 6, Chișinău
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-primary-foreground mb-6"
            >
              Viitorul tău{" "}
              <span className="text-gradient-hero">începe aici.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-lg text-brand-pale/80 max-w-xl mb-8"
            >
              Formăm specialiști pentru industria de mâine. Învață meserii
              reale, câștigă experiență practică și construiește-ți o carieră
              solidă.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#admitere"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-background text-foreground font-semibold text-sm hover:bg-brand-pale transition-colors"
              >
                Aplică acum
                <ArrowRight size={16} />
              </a>
              <a
                href="#programe"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:border-primary-foreground/60 transition-colors"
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
              <div key={i} className="text-center lg:text-left">
                <div className="text-4xl lg:text-5xl font-bold text-primary-foreground">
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
