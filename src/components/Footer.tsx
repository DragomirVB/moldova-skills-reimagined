import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Logo from "@/components/Logo";

const Footer = () => {
  return (
    <footer
      id="contacte"
      className="relative bg-brand-ink text-primary-foreground overflow-hidden"
    >
      <div className="absolute inset-0 bg-circuit-tile opacity-[0.12]" />

      <div className="container py-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo className="h-14 mb-5" inverted />
            <p className="text-sm opacity-60 leading-relaxed">
              Educație practică, tehnologie modernă, oportunități reale —
              pentru viitorul Republicii Moldova.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-extrabold mb-4 tracking-wide text-brand-cyan">
              NAVIGARE
            </h4>
            <ul className="space-y-2.5">
              {["Acasă", "Programe", "Admitere", "Activități", "Proiecte"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm opacity-60 hover:opacity-100 hover:text-brand-cyan transition-all"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-extrabold mb-4 tracking-wide text-brand-cyan">
              PROGRAME
            </h4>
            <ul className="space-y-2.5">
              {[
                "Electrician",
                "Tâmplar",
                "Tipograf",
                "Bucătar",
                "Operator PC",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm opacity-60 hover:opacity-100 hover:text-brand-cyan transition-all"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-extrabold mb-4 tracking-wide text-brand-cyan">
              CONTACTE
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm opacity-70">
                <MapPin size={16} className="flex-shrink-0 mt-0.5 text-brand-cyan" />
                <span>Chișinău, Republica Moldova</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm opacity-70">
                <Phone size={16} className="flex-shrink-0 mt-0.5 text-brand-cyan" />
                <span>+373 22 XXX XXX</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm opacity-70">
                <Mail size={16} className="flex-shrink-0 mt-0.5 text-brand-cyan" />
                <span>info@sp6.md</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm opacity-70">
                <Clock size={16} className="flex-shrink-0 mt-0.5 text-brand-cyan" />
                <span>Luni–Vineri: 08:00–17:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-cyan/15 relative z-10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs opacity-50">
            © 2026 IP Școala Profesională Nr. 6, Chișinău. Toate drepturile
            rezervate. · sp6.md
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-xs opacity-50 hover:text-brand-cyan hover:opacity-100 transition-all">
              Transparență
            </a>
            <a href="#" className="text-xs opacity-50 hover:text-brand-cyan hover:opacity-100 transition-all">
              Bibliotecă
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
