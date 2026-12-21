import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Acasa from "./pages/Acasa";
import Admitere from "./pages/Admitere";
import Contacte from "./pages/Contacte";
import Despre from "./pages/Despre";
import Educatie from "./pages/Educatie";
import Elevi from "./pages/Elevi";
import Meserii from "./pages/Meserii";
import Noutati from "./pages/Noutati";
import Transparenta from "./pages/Transparenta";

function SusLaSchimbare() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Negasit() {
  return (
    <section className="max-w-site mx-auto px-6 py-24 flex flex-col gap-4">
      <h1 className="text-4xl text-brand">Pagina nu a fost găsită</h1>
      <Link to="/" className="font-extrabold">Înapoi la pagina principală →</Link>
    </section>
  );
}

export default function App() {
  return (
    <Layout>
      <SusLaSchimbare />
      <Routes>
        <Route path="/" element={<Acasa />} />
        <Route path="/despre" element={<Despre />} />
        <Route path="/meserii" element={<Meserii />} />
        <Route path="/educatie" element={<Educatie />} />
        <Route path="/admitere" element={<Admitere />} />
        <Route path="/elevi" element={<Elevi />} />
        <Route path="/noutati" element={<Noutati />} />
        <Route path="/transparenta" element={<Transparenta />} />
        <Route path="/contacte" element={<Contacte />} />
        <Route path="*" element={<Negasit />} />
      </Routes>
    </Layout>
  );
}
