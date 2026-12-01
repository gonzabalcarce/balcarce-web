import Header from "./components/Header";
import Hero from "./components/Hero";
import Coverages from "./components/Coverages";
import About from "./components/About";
import Insurers from "./components/Insurers";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#0B1F3A]">
      <Header />
      <main>
        <Hero />
        <Coverages />
        <About />
        <Insurers />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
