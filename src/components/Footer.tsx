import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contacte" className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
                <polygon
                  points="24,2 44,14 44,34 24,46 4,34 4,14"
                  className="fill-primary-foreground"
                />
                <text
                  x="24"
                  y="32"
                  textAnchor="middle"
                  className="fill-primary font-heading"
                  fontSize="24"
                  fontWeight="700"
                >
                  6
                </text>
              </svg>
              <div className="leading-tight">
                <span className="block text-sm font-bold tracking-tight">
                  ȘP Nr. 6
                </span>
                <span className="block text-[11px] opacity-60 tracking-wide">
                  CHIȘINĂU
                </span>
              </div>
            </div>
            <p className="text-sm opacity-60 leading-relaxed">
              Formăm specialiști pentru industria de mâine din Republica
              Moldova.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold mb-4 tracking-wide">NAVIGARE</h4>
            <ul className="space-y-2.5">
              {["Acasă", "Programe", "Admitere", "Activități", "Proiecte"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm opacity-60 hover:opacity-100 transition-opacity"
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
            <h4 className="text-sm font-bold mb-4 tracking-wide">PROGRAME</h4>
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
                    className="text-sm opacity-60 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold mb-4 tracking-wide">CONTACTE</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm opacity-60">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span>Chișinău, Republica Moldova</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm opacity-60">
                <Phone size={16} className="flex-shrink-0 mt-0.5" />
                <span>+373 22 XXX XXX</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm opacity-60">
                <Mail size={16} className="flex-shrink-0 mt-0.5" />
                <span>info@sp6.md</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm opacity-60">
                <Clock size={16} className="flex-shrink-0 mt-0.5" />
                <span>Luni–Vineri: 08:00–17:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs opacity-40">
            © 2026 IP Școala Profesională Nr. 6, Chișinău. Toate drepturile
            rezervate.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-xs opacity-40 hover:opacity-70 transition-opacity">
              Transparență
            </a>
            <a href="#" className="text-xs opacity-40 hover:opacity-70 transition-opacity">
              Bibliotecă
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
