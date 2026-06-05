import { useState, useEffect } from "react";
import { Calculator, Percent, ShieldCheck, DollarSign, ArrowRight } from "lucide-react";
import { DEALER_INFO } from "../data";

interface FinancingCalculatorProps {
  selectedModelId: string;
  selectedTrim: string;
  selectedPrice: number;
}

const ALL_VARIANTS = [
  { name: "Geely EX2 Pro", price: 239900000, modelId: "ex2" },
  { name: "Geely EX2 Max", price: 269900000, modelId: "ex2" },
  { name: "Geely EX5 Pro", price: 475000000, modelId: "ex5" },
  { name: "Geely EX5 Max", price: 505000000, modelId: "ex5" },
  { name: "Geely Starray EM-i", price: 499000000, modelId: "starray" },
];

export default function FinancingCalculator({
  selectedModelId,
  selectedTrim,
  selectedPrice,
}: FinancingCalculatorProps) {
  const [activeVariant, setActiveVariant] = useState(ALL_VARIANTS[3]); // Default Geely EX5 Max
  const [dpPercentage, setDpPercentage] = useState<number>(20); // Default 20%
  const [tenureYears, setTenureYears] = useState<number>(5); // Default 5 years

  // Synchronize state if parent changes selected vehicle trim
  useEffect(() => {
    if (selectedTrim) {
      const match = ALL_VARIANTS.find(
        (v) =>
          v.name.toLowerCase().includes(selectedTrim.toLowerCase()) ||
          v.modelId === selectedModelId
      );
      if (match) {
        // Double check exact price and name match or look for closest price variant
        const exactMatch = ALL_VARIANTS.find(v => v.price === selectedPrice);
        setActiveVariant(exactMatch || match);
      }
    }
  }, [selectedModelId, selectedTrim, selectedPrice]);

  // Suku bunga flat tahunan berdasarkan tenor (Indonesian market realistic rates)
  const getInterestRate = (years: number) => {
    switch (years) {
      case 1:
        return 2.88;
      case 2:
        return 3.15;
      case 3:
        return 3.48;
      case 4:
        return 3.98;
      case 5:
        return 4.45;
      default:
        return 3.99;
    }
  };

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Kalkulasi detail kredit flat
  const dpAmount = Math.round((activeVariant.price * dpPercentage) / 100);
  const loanPrincipal = activeVariant.price - dpAmount;
  const annualRate = getInterestRate(tenureYears);
  
  // Total bunga flat
  const totalInterest = Math.round(loanPrincipal * (annualRate / 100) * tenureYears);
  const totalLoanRepayable = loanPrincipal + totalInterest;
  const monthlyInstallment = Math.round(totalLoanRepayable / (tenureYears * 12));

  // WhatsApp submission URL
  const handleApplyFinance = () => {
    const text = `Halo, saya ingin berkonsultasi mengenai pengajuan kredit mobil Geely OTR BSD ke PT Dwi Putra Motor:
- Model unit: ${activeVariant.name}
- Harga unit: ${formatPrice(activeVariant.price)}
- Tenor kredit: ${tenureYears} Tahun (${tenureYears * 12} bulan)
- DP Kredit: ${dpPercentage}% (${formatPrice(dpAmount)})
- Angsuran Bulanan (Est): ${formatPrice(monthlyInstallment)} / bulan (Bunga flat ${annualRate}% p.a.)

Mohon kirimkan persyaratan dan cashback/diskon tambahan khusus pemesanan minggu ini. Terimakasih.`;
    
    window.open(`https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="calculator" className="py-24 bg-white" style={{ contentVisibility: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-brand-blue uppercase block mb-3">
            Financial Suite
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 uppercase">
            Simulasi Kredit Pintar
          </h2>
          <p className="mt-4 text-slate-500 font-light text-sm">
            Hitung angsuran bulanan yang sesuai dengan finansial Anda menggunakan tenor fleksibel serta suku bunga flat bersahabat dari mitra leasing resmi PT Dwi Putra Motor.
          </p>
        </div>

        {/* Calculator Widget Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Inputs Panel */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl border border-slate-200/80 p-6 sm:p-8 flex flex-col gap-6 text-left">
            
            {/* Input Row: Variant dropdown */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Pilih Tipe & Varian Mobil
              </label>
              <select
                className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue cursor-pointer"
                value={activeVariant.name}
                onChange={(e) => {
                  const match = ALL_VARIANTS.find((v) => v.name === e.target.value);
                  if (match) setActiveVariant(match);
                }}
              >
                {ALL_VARIANTS.map((variant) => (
                  <option key={variant.name} value={variant.name}>
                    {variant.name} — {formatPrice(variant.price)}
                  </option>
                ))}
              </select>
            </div>

            {/* Input Row: DP Slider */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Uang Muka (Down Payment)
                </label>
                <span className="text-sm font-bold text-brand-blue bg-brand-blue/15 px-2.5 py-0.5 rounded-md flex items-center gap-1 font-display">
                  <Percent className="w-3.5 h-3.5" />
                  {dpPercentage}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="5"
                value={dpPercentage}
                onChange={(e) => setDpPercentage(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>DP Minimal (10%)</span>
                <span>DP Maksimal (50%)</span>
              </div>
              {/* Cash Equivalency Display */}
              <div className="bg-white border border-slate-200/50 rounded-xl px-4 py-3 flex justify-between items-center text-sm">
                <span className="text-slate-500">Nominal Down Payment:</span>
                <span className="font-extrabold text-slate-800 font-display">{formatPrice(dpAmount)}</span>
              </div>
            </div>

            {/* Input Row: Tenur Button Grid */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Pilih Jangka Waktu (Tenor)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((year) => {
                  const isActive = tenureYears === year;
                  return (
                    <button
                      key={year}
                      onClick={() => setTenureYears(year)}
                      className={`py-3 px-2 rounded-xl border text-xs font-semibold font-display tracking-wide transition-all ${
                        isActive
                           ? "bg-brand-blue text-white border-transparent shadow-md scale-[1.03]"
                           : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      {year} Tahun
                      <span className="block text-[9px] font-medium opacity-80 mt-0.5">({year * 12} Bln)</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Financial Disclaimer */}
            <p className="text-[10px] text-slate-400 font-light leading-normal leading-relaxed">
              *Perhitungan diatas bersifat estimasi kasar menggunakan bunga flat standar dealer. Pajak area, biaya admin kredit, skema asuransi jiwa/kendaraan, dan provisi bergantung pada kebijakan kredit yang dipilih sewaktu penandatanganan SPK.
            </p>

          </div>

          {/* Right Results Breakdown Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white text-left shadow-2xl relative overflow-hidden flex flex-col justify-between self-stretch min-h-[460px]">
            
            {/* Background geometric flare */}
            <div className="absolute top-0 right-0 p-8 w-44 h-44 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-6">
              
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <Calculator className="w-5 h-5 text-brand-blue" />
                <h3 className="font-display font-extrabold text-lg uppercase tracking-wide">Rincian Estimasi</h3>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-slate-400 text-xs uppercase font-semibold">Tipe Mobil Terpilih</span>
                <span className="text-xl font-display font-black text-white">{activeVariant.name}</span>
                <span className="text-sm font-semibold text-brand-blue bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg inline-block w-fit">
                  {formatPrice(activeVariant.price)} (OTR BSD)
                </span>
              </div>

              <div className="flex flex-col gap-3.5 border-t border-b border-white/10 py-5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Uang Muka (DP) Nom:</span>
                  <span className="font-bold text-slate-200">{formatPrice(dpAmount)} ({dpPercentage}%)</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Pokok Utang Kredit:</span>
                  <span className="font-bold text-slate-200">{formatPrice(loanPrincipal)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Suku Bunga Flat p.a:</span>
                  <span className="font-bold text-emerald-400">{annualRate}% / Tahun</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Lama Angsuran:</span>
                  <span className="font-bold text-slate-200">{tenureYears * 12} Kali Angsuran</span>
                </div>
              </div>

            </div>

            <div className="relative z-10 mt-8 flex flex-col gap-4">
              
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">
                  Estimasi Angsuran Bulanan:
                </span>
                <span className="text-2xl sm:text-3xl font-display font-black text-brand-blue">
                  {formatPrice(monthlyInstallment)}<span className="text-xs text-white/70 font-medium font-sans"> / bulan</span>
                </span>
                <span className="text-[9px] text-slate-400 italic mt-0.5">Sudah termasuk asuransi & biaya provisi flat.</span>
              </div>

              <button
                onClick={handleApplyFinance}
                className="w-full py-4 rounded-xl bg-brand-blue text-white font-bold font-display text-xs tracking-wider uppercase hover:bg-brand-blue-hover transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-blue/20"
              >
                <span>Ajukan Kredit via Whatsapp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
