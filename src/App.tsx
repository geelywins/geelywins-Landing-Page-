import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CarShowcase from "./components/CarShowcase";
import SpecComparer from "./components/SpecComparer";
import FinancingCalculator from "./components/FinancingCalculator";
import LeadForm from "./components/LeadForm";
import Footer from "./components/Footer";

export default function App() {
  // Synchronized state for the loan financing workflow
  const [calculatorState, setCalculatorState] = useState({
    modelId: "ex5",
    trimName: "EX5 Max",
    price: 505000000,
  });

  const handleSelectForCalculator = (modelId: string, trimName: string, price: number) => {
    setCalculatorState({ modelId, trimName, price });
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 antialiased overflow-x-hidden selection:bg-brand-cyan/30 selection:text-slate-900">
      
      {/* 1. Header Navigation Panel */}
      <Header />

      {/* 2. Hero Interactive Banner with background visual assets */}
      <Hero />

      {/* Main Body Grid */}
      <main className="relative z-10">
        
        {/* 3. Interactive Showroom showcase with color selectors and live quotes */}
        <CarShowcase onSelectForCalculator={handleSelectForCalculator} />

        {/* 4. Specifications side-by-side comparison matrix */}
        <SpecComparer />

        {/* 5. Loan Credit Finance Estimator Suite */}
        <FinancingCalculator
          selectedModelId={calculatorState.modelId}
          selectedTrim={calculatorState.trimName}
          selectedPrice={calculatorState.price}
        />

        {/* 6. Lead Capture & Test Drive registration system synced to Whatsapp */}
        <LeadForm />

      </main>

      {/* 7. Corporate Footer with address, map direction hooks, and active operations */}
      <Footer />

      {/* Sticky Action Button for instant Whatsapp helpline (Floating widget bottom-4 right-4) */}
      <a
        href="https://wa.me/6287710208822?text=Halo%20Geely%20BSD%20PT%20Dwi%20Putra%20Motor%2C%20saya%20tertarik%20dengan%20info%20diskon%20promo%20unit%20mobil%20Geely%20terbaru."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct Whatsapp Button"
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-teal-800 text-white shadow-2xl hover:bg-teal-900 hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer border border-white/10 group group-hover:shadow-[#09D0C1]/50"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out text-[11px] font-bold font-display uppercase tracking-wider block whitespace-nowrap group-hover:pr-3">
          Tanya Sales Whatsapp
        </span>
        <svg
          className="w-5 h-5 text-white fill-current shrink-0"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.022-.015-.044-.029-.066-.044-.224-.136-1.32-.65-1.52-.723-.203-.075-.35-.112-.497.112-.147.224-.57.723-.7.85-.127.128-.256.14-.497.022a8.61 8.61 0 0 1-1.954-1.215 9.49 9.49 0 0 1-1.408-1.75c-.243-.415-.026-.639.18-.844l.448-.522c.074.004.145-.011.215-.035.127-.044.223-.075.32-.224.097-.148.048-.282-.022-.43-.07-.148-.497-1.192-.68-1.636-.184-.442-.362-.381-.497-.388-.128-.007-.272-.008-.415-.008a.83.83 0 0 0-.6.282c-.22.243-.842.823-.842 2.01 0 1.186.864 2.33 1.02 2.535.158.204 1.704 2.602 4.129 3.651.57.247 1.018.395 1.365.505.578.183 1.103.157 1.517.097.46-.067 1.52-.62 1.737-1.22.217-.6.217-1.112.152-1.22-.066-.107-.244-.17-.468-.285Z" />
          <path d="M12.003 21c-1.74 0-3.41-.45-4.89-1.29l-.35-.19-3.64.95.97-3.55-.21-.34A8.96 8.96 0 0 1 2.5 12c0-4.96 4.04-9 9-9 4.96 0 9 4.04 9 9s-4.04 9-9 9Zm0-19C6.483 2 2 6.48 2 12c0 1.77.47 3.49 1.35 5.03L2 22l5.13-1.34c1.47.8 3.14 1.22 4.87 1.22 5.52 0 10-4.48 10-10C22 6.48 17.52 2 12.003 2Z" />
        </svg>
      </a>

    </div>
  );
}
