import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/Logo";

const navItems = [
  { label: "Acasă", href: "#" },
  { label: "Programe", href: "#programe" },
  { label: "Admitere", href: "#admitere" },
  { label: "Noutăți", href: "#noutati" },
  { label: "Contacte", href: "#contacte" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center" aria-label="IP Școala Profesională Nr. 6">
          <Logo className="h-12" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#admitere"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold rounded-lg bg-primary text-primary-foreground hover:bg-brand-deep transition-colors"
          >
            Aplică acum
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-primary"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container py-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary py-2"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#admitere"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold rounded-lg bg-primary text-primary-foreground mt-2"
              >
                Aplică acum
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
