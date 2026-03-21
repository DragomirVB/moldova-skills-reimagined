import { motion } from "framer-motion";

const news = [
  {
    date: "Mar 2026",
    title: "Deschiderea PowerUp Zone — spațiu nou pentru elevi",
    excerpt:
      "Am celebrat deschiderea oficială a PowerUp Zone, un spațiu creat prin proiectul Civic Lab 2.0.",
  },
  {
    date: "Feb 2026",
    title: "Lansarea proiectului WBL-Quality MD",
    excerpt:
      "Participarea la întâlnirea de lansare a proiectului WBL-Quality MD în Frankfurt, Germania.",
  },
  {
    date: "Feb 2026",
    title: "Concurs de matematică — rezultate excepționale",
    excerpt:
      "Elevii au demonstrat că matematica poate fi captivantă în cadrul decadei de cultură generală.",
  },
];

const NewsSection = () => {
  return (
    <section id="noutati" className="py-20 lg:py-28 bg-brand-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-bright mb-3">
              Comunitate
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
              Ultimele noutăți
            </h2>
          </div>
          <a
            href="#"
            className="text-sm font-medium text-brand-bright hover:text-brand-mid transition-colors"
          >
            Toate noutățile →
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-card rounded-xl border border-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <span className="text-xs font-medium text-brand-accent">
                {item.date}
              </span>
              <h3 className="text-base font-bold text-foreground mt-2 mb-3 group-hover:text-brand-bright transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.excerpt}
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-sm font-medium text-brand-bright hover:text-brand-mid transition-colors"
              >
                Citește →
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
