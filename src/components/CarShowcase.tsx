import { useState } from "react";
import { Check, ShieldAlert, Sliders, Battery, Calendar, CreditCard, ChevronRight, Share2 } from "lucide-react";
import { CARS_DATA, DEALER_INFO } from "../data";
import { CarModel } from "../types";

interface CarShowcaseProps {
  onSelectForCalculator: (modelId: string, trimName: string, price: number) => void;
}

export default function CarShowcase({ onSelectForCalculator }: CarShowcaseProps) {
  const [selectedModel, setSelectedModel] = useState<CarModel>(CARS_DATA[0]);
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);

  const handleModelChange = (model: CarModel) => {
    setSelectedModel(model);
    setSelectedColorIndex(0);
  };

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const getWhatsAppTrimMessage = (modelName: string, variantTrim: string, price: number) => {
    const text = `Halo, saya ingin menanyakan promo terbaru untuk Geely ${modelName} tipe ${variantTrim} seharga ${formatPrice(
      price
    )} OTR Jakarta/Tangerang di Geely BSD PT Dwi Putra Motor. Mohon kirimkan simulasi penawarannya. Terimakasih.`;
    return `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="models" className="py-24 bg-white" style={{ contentVisibility: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-brand-blue uppercase block mb-3">
            Premium Showroom BSD
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 uppercase tracking-tight">
            Koleksi Unit Terbaru Geely
          </h2>
          <p className="mt-4 text-slate-500 font-light text-base">
            Pilihlah tipe mobil listrik murni (EV) atau super hibrida (PHEV) berteknologi kelas dunia dari line-up andalan kami.
          </p>

          {/* Model Tabs Navigation */}
          <div className="flex justify-center mt-8 p-1.5 bg-slate-100 rounded-2xl max-w-lg mx-auto border border-slate-200">
            {CARS_DATA.map((car) => {
              const isActive = selectedModel.id === car.id;
              return (
                <button
                  key={car.id}
                  onClick={() => handleModelChange(car)}
                  className={`flex-1 py-3 text-xs sm:text-sm font-bold font-display rounded-xl tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-slate-900 text-white shadow-md scale-[1.02]"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                  aria-label={`View ${car.name}`}
                >
                  {car.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Model Showcase Base */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Visuals, Color Selector, Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Main Visual Frame with Floating Color indicator */}
            <div className="relative h-80 sm:h-96 md:h-[420px] rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center p-4 shadow-sm group">
              <div className="absolute inset-0 bg-radial-gradient from-white to-slate-100/50" />
              
              <img
                src={selectedModel.unsplashImage}
                alt={`${selectedModel.name} Showcase`}
                className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-xl transition-all duration-700 ease-out transform group-hover:scale-[1.02]"
              />

              {/* Propulsion Flag */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold uppercase tracking-wider font-display">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                <span>{selectedModel.propulsion}</span>
              </div>

              {/* Paint Color Indicator Overlaid */}
              <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-white/80 backdrop-blur-md shadow-sm border border-slate-100 text-xs font-semibold text-slate-800">
                Warna: <span className="font-bold text-slate-950">{selectedModel.colors[selectedColorIndex].name}</span>
              </div>
            </div>

            {/* Interactive Paint Color Picker Widget */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left w-full sm:w-auto">
                <span className="text-xs text-slate-400 font-medium block">Pilihan Eksterior</span>
                <span className="text-sm font-bold text-slate-800">{selectedModel.colors[selectedColorIndex].name}</span>
              </div>
              <div className="flex gap-2 w-full sm:w-auto justify-start sm:justify-end">
                {selectedModel.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColorIndex(idx)}
                    className={`w-9 h-9 rounded-full border-2 transition-all duration-300 relative flex items-center justify-center cursor-pointer ${
                      selectedColorIndex === idx ? "border-slate-800 scale-110 shadow-md" : "border-transparent hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                  >
                    {selectedColorIndex === idx && (
                      <Check className={`w-4 h-4 ${color.hex === "#FFFFFF" || color.hex === "#ECEFF2" ? "text-slate-950" : "text-white"}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Highlighted Specs Card */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 block font-medium uppercase tracking-wider">Performa Motor</span>
                <span className="text-sm sm:text-base font-extrabold text-slate-800 font-display block mt-1">{selectedModel.specs.power}</span>
              </div>
              <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 block font-medium uppercase tracking-wider">Baterai / Mesin</span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-800 font-display block mt-1 line-clamp-2 leading-snug">{selectedModel.specs.batteryCapacity}</span>
              </div>
              <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 block font-medium uppercase tracking-wider">Jarak Tempuh</span>
                <span className="text-sm sm:text-base font-extrabold text-emerald-600 font-display block mt-1">{selectedModel.specs.range}</span>
              </div>
              <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-100 text-left">
                <span className="text-[10px] text-slate-400 block font-medium uppercase tracking-wider">Akselerasi</span>
                <span className="text-sm sm:text-base font-extrabold text-slate-800 font-display block mt-1">{selectedModel.specs.acceleration}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Key description, variant details, CTA pricing buttons */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div>
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block mb-1">
                {selectedModel.segment}
              </span>
              <h3 className="text-3xl font-display font-extrabold text-slate-900 uppercase">
                {selectedModel.name}
              </h3>
              <p className="text-slate-500 font-light text-sm italic mt-1">
                "{selectedModel.tagline}"
              </p>
            </div>

            {/* Price Cards & Variant Grid */}
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-2">
                Daftar Varian & Harga OTR Jakarta/Tangerang:
              </h4>
              <div className="flex flex-col gap-3">
                {selectedModel.variants.map((variant) => (
                  <div
                    key={variant.trim}
                    className="p-4 rounded-xl border border-slate-200 bg-white hover:border-brand-blue/30 transition-colors shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 group"
                  >
                    <div>
                      <h5 className="font-display font-extrabold text-slate-800 text-base">{variant.trim}</h5>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-[11px] text-slate-400">
                        {variant.highlightSpecs?.map((spec) => (
                          <span key={spec} className="inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end w-full sm:w-auto">
                      <span className="text-lg font-display font-black text-slate-900">
                        {formatPrice(variant.price)}
                      </span>
                      <div className="flex gap-2 mt-2 w-full justify-end">
                        <button
                          onClick={() => {
                            onSelectForCalculator(selectedModel.id, variant.trim, variant.price);
                            const calcSec = document.getElementById("calculator");
                            if (calcSec) calcSec.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-[10px] font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <CreditCard className="w-3.5 h-3.5 text-slate-500" />
                          Simulasi Kredit
                        </button>
                        <a
                          href={getWhatsAppTrimMessage(selectedModel.name, variant.trim, variant.price)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-[10px] font-bold text-white transition-all cursor-pointer"
                        >
                          Tanya Promo
                          <ChevronRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Features List */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-blue" />
                Fitur Keunggulan Utama:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-slate-600">
                {selectedModel.keyFeatures.map((ft, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span className="leading-tight">{ft}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Life Warranty Notice */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-slate-800">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
              <p className="text-[11px] font-medium leading-relaxed">
                <span className="font-bold text-amber-800">LIFETIME Aegis Battery Warranty</span> khusus untuk pembeli pertama di dealer kami, BSD Tangerang (PT Dwi Putra Motor). S&K berlaku.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
