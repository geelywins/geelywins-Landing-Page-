import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import { DEALER_INFO } from "../data";

export default function Hero() {
  const handleScrollToModels = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("models");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen bg-slate-950 flex items-center justify-center overflow-hidden pt-16">
      {/* Visual Overlay Graphic */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-radial-gradient from-slate-900/40 via-slate-950/80 to-slate-950 z-10" />
        <img
          src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1600&auto=format&fit=crop"
          alt="Premium EV Night Vision"
          className="w-full h-full object-cover object-center opacity-45 mix-blend-luminosity scale-[1.05]"
        />
      </div>

      {/* Decorative Cyan Neon Glow */}
      <div className="absolute top-[25%] left-[20%] w-96 h-96 rounded-full bg-brand-blue/20 blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] w-96 h-96 rounded-full bg-brand-blue/10 blur-[130px] mix-blend-screen pointer-events-none animate-pulse" />

      {/* Hero Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center md:text-left">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-7 flex flex-col gap-6">
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-center md:self-start items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-blue text-xs font-semibold tracking-wider uppercase backdrop-blur-md"
            >
              <Zap className="w-3.5 h-3.5 animate-bounce text-brand-blue" />
              <span>Official Dealer Geely BSD - PT Dwi Putra Motor</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-tight uppercase"
            >
              The Next Gen <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-blue-400 to-indigo-300">
                Otomotif Premium
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-slate-300 text-base sm:text-lg max-w-xl font-light leading-relaxed"
            >
              Selamat datang di era baru berkendara di Indonesia bersama **Geely BSD**. Temukan teknologi Aegis Battery tercanggih dan efisiensi hibrida NordThor mutakhir bersama **PT Dwi Putra Motor**.
            </motion.p>

            {/* Quick Metrics */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-white/10 py-6 my-2 text-left"
            >
              <div>
                <span className="block text-slate-400 text-xs font-medium tracking-wide uppercase">EX2 Series</span>
                <span className="text-xl sm:text-2xl font-bold font-display text-white">Rp 239.9 Jt<span>*</span></span>
              </div>
              <div>
                <span className="block text-slate-400 text-xs font-medium tracking-wide uppercase">EX5 Series</span>
                <span className="text-xl sm:text-2xl font-bold font-display text-white">Rp 475.0 Jt<span>*</span></span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-slate-400 text-xs font-medium tracking-wide uppercase">Starray PHEV</span>
                <span className="text-xl sm:text-2xl font-bold font-display text-white">Rp 499.0 Jt<span>*</span></span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <a
                href="#models"
                onClick={handleScrollToModels}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-blue text-white font-bold font-display text-sm tracking-uppercase hover:bg-brand-blue-hover transition-all duration-300 transform hover:scale-[1.02] shadow-2xl shadow-brand-blue/30 cursor-pointer"
              >
                <span>Lihat Unit & Brosur</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-bold font-display text-sm border border-white/10 hover:bg-white/15 transition-all duration-300"
              >
                <span>Daftar Test Drive</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-4 text-xs text-slate-400 justify-center md:justify-start pt-2"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Garansi Resmi ATPM
              </span>
              <span className="text-white/20">•</span>
              <span>Unit Ready Stock BSD</span>
              <span className="text-white/20">•</span>
              <span>PT Dwi Putra Motor</span>
            </motion.div>
          </div>

          {/* Right Floating Card Panel with Current Model Promo */}
          <div className="md:col-span-5 relative mt-6 md:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full max-w-sm rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-6 flex flex-col gap-5 text-left text-white shadow-3xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 w-44 h-44 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none" />
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-brand-blue text-[10px] uppercase font-bold tracking-widest block mb-0.5">Highlight Model</span>
                  <h3 className="text-2xl font-display font-extrabold font-bold">GEELY EX5 MAX</h3>
                </div>
                <span className="px-2 py-1 rounded bg-brand-blue/20 border border-brand-blue/40 text-brand-blue text-[10px] font-bold">
                  BEST SELLER
                </span>
              </div>

              <div className="relative h-44 rounded-xl overflow-hidden bg-slate-900 border border-white/5 group">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&auto=format&fit=crop"
                  alt="Geely EX5"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 text-[10px] font-bold text-slate-200">
                  Aegis Short Blade LFP Battery
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs border-b border-white/5 pb-2">
                  <span className="text-slate-400">Jarak Tempuh</span>
                  <span className="font-bold text-slate-200">Up to 510 Km (WLTP)</span>
                </div>
                <div className="flex justify-between text-xs border-b border-white/5 pb-2">
                  <span className="text-slate-400">Tenaga Maksimum</span>
                  <span className="font-bold text-emerald-400">218 HP</span>
                </div>
                <div className="flex justify-between text-xs pb-1">
                  <span className="text-slate-400">Harga OTR Jakarta/Tangerang</span>
                  <span className="font-bold text-brand-blue">Rp 505.000.000</span>
                </div>
              </div>

              <a
                href="#contact"
                className="w-full py-3 rounded-xl bg-white text-slate-950 font-bold font-display text-xs tracking-wider uppercase hover:bg-slate-100 transition-colors text-center"
              >
                Dapatkan Promo Spesial
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
