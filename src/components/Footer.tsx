import { MapPin, Phone, Instagram, Youtube, Clock, ShieldCheck, ArrowUpCircle } from "lucide-react";
import { DEALER_INFO } from "../data";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getWaUrl = () => {
    const text = "Halo Geely BSD PT Dwi Putra Motor, saya ingin bertanya info promo OTR BSD.";
    return `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <footer id="about" className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900 pt-16 pb-8" style={{ contentVisibility: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dealership Info Panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 pb-12 border-b border-slate-900 text-left">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-black uppercase tracking-widest text-white">
                GEELY
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-brand-blue text-white font-bold font-display">
                BSD
              </span>
            </div>
            
            <span className="text-xs text-slate-300 font-bold tracking-wider uppercase block">
              PT DWI PUTRA MOTOR
            </span>

            <p className="text-xs text-slate-500 leading-relaxed font-light">
              Main dealer authorized resmi Geely terbesar di kawasan BSD Tangerang. Bertekad melayani penjualan unit (Sales), dukungan suku cadang asli (Spareparts), serta pusat servis terpadu (Service).
            </p>

            {/* Social media badge buttons */}
            <div className="flex gap-3 mt-2">
              <a
                href={getWaUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-brand-blue hover:text-white transition-colors"
                aria-label="Connect via WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={DEALER_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#E1306C] hover:border-transparent transition-colors"
                aria-label="Connect via Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={DEALER_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] hover:border-transparent transition-colors"
                aria-label="Connect via YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Operation Hours */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-blue" />
              Jam Operasional Showroom:
            </h4>
            
            <div className="flex flex-col gap-3 text-xs">
              {DEALER_INFO.workingHours.map((wh) => (
                <div key={wh.day} className="flex justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-slate-300">{wh.day}</span>
                  <span className="text-slate-500">{wh.hours}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-500 italic font-light mt-1">
              *Uji kendara (test drive) disarankan untuk menjadwalkan kunjungan di form atas agar tidak antre.
            </p>
          </div>

          {/* Column 3: Address & Directions */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-blue" />
              Alamat Geely BSD:
            </h4>
            
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              {DEALER_INFO.fullAddress} <br />
              <span className="text-slate-500 font-light text-[11px]">
                (Kawasan BSD City - Dekat Astra Biz Center & ICE BSD, Tangerang Banten 15339)
              </span>
            </p>

            {/* Quick interactive directions mock helper */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold font-display text-brand-blue hover:text-white flex items-center gap-1.5 mt-2 transition-colors"
            >
              <span>Petunjuk Arah Google Maps</span>
              <span className="bg-brand-blue/20 px-1.5 py-0.5 rounded text-[9px] uppercase font-bold text-brand-blue">
                BUKA PETA
              </span>
            </a>
          </div>

        </div>

        {/* Section Benefits / Dealer Advantages Grid */}
        <div id="benefits" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12 border-b border-slate-900 text-left">
          {DEALER_INFO.benefits.map((bn, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0" />
              <h5 className="font-display font-medium text-white text-xs sm:text-sm">{bn.title}</h5>
              <p className="text-[11px] text-slate-500 leading-snug">{bn.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Back to top and Rights Disclaimers */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12">
          
          <div className="flex flex-col gap-1.5 text-center sm:text-left text-xs text-slate-600 font-light">
            <p>© {new Date().getFullYear()} PT Dwi Putra Motor - Geely BSD. Hak Cipta Dilindungi Undang-Undang.</p>
            <p>
              Situs ini dikembangkan oleh dealer resmi untuk keperluan edukasi katalog OTR, promosi bulanan, dan registrasi digital SPK Geely di Indonesia.
            </p>
          </div>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-colors text-white font-display text-xs font-bold shrink-0 cursor-pointer"
            aria-label="Back to top"
          >
            <span>Kembali Ke Atas</span>
            <ArrowUpCircle className="w-4 h-4 text-brand-blue" />
          </button>

        </div>

      </div>
    </footer>
  );
}
