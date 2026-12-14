import { useEffect } from "react";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import MobileDock from "./components/layout/MobileDock";
import { ToastProvider } from "./components/ui/Toast";
import Variacoes from "./components/Variacoes";
import { VariacaoProvider } from "./lib/variacao";
import { ativarLinksSuaves } from "./lib/scroll";
import Agenda from "./sections/agenda/Agenda";
import Diferenciais from "./sections/Diferenciais";
import Hero from "./sections/Hero";
import Manual from "./sections/Manual";
import Portfolio from "./sections/Portfolio";
import Procedimentos from "./sections/Procedimentos";
import Sobre from "./sections/Sobre";

export default function App() {
  useEffect(() => ativarLinksSuaves(), []);

  return (
    <VariacaoProvider>
      <ToastProvider>
        <Header />
        <main className="overflow-x-clip">
          <Hero />
          <Diferenciais />
          <Procedimentos />
          <Agenda />
          <Portfolio />
          <Sobre />
          <Manual />
        </main>
        <Footer />
        <MobileDock />
        <Variacoes />
      </ToastProvider>
    </VariacaoProvider>
  );
}
