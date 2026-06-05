import { useState, useEffect } from "react";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { DEALER_INFO } from "../data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waMessage = encodeURIComponent(
    "Halo Geely BSD PT Dwi Putra Motor, saya ingin berkonsultasi mengenai unit dan promo mobil Geely terbaru."
  );
  const waUrl = `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${waMessage}`;

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100 py-3"
          : "bg-gradient-to-b from-black/60 to-transparent py-5 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand / Dealer name */}
          <a href="#" className="flex flex-col select-none group text-left">
            <div className="flex items-center gap-2">
              <span
                className={`font-display text-2xl font-black uppercase tracking-widest transition-colors ${
                  isScrolled ? "text-slate-900" : "text-white"
                }`}
              >
                GEELY
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-brand-blue text-white font-bold font-display">
                BSD
              </span>
            </div>
            <span
              className={`text-[9px] font-medium tracking-wider uppercase ${
                isScrolled ? "text-slate-500" : "text-slate-300"
              }`}
            >
              PT Dwi Putra Motor
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            {[
              { label: "Koleksi Mobil", href: "#models" },
              { label: "Komparasi", href: "#comparison" },
              { label: "Kalkulator Kredit", href: "#calculator" },
              { label: "Keuntungan", href: "#benefits" },
              { label: "Lokasi & Kontak", href: "#about" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-brand-blue after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left ${
                  isScrolled
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct Chat via Whatsapp"
              id="cta-whatsapp-header"
              style={{ contentVisibility: "auto" }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold font-display tracking-wide uppercase transition-all duration-300 transform hover:scale-[1.03] ${
                isScrolled
                  ? "bg-brand-blue text-white shadow-md hover:bg-brand-blue-hover hover:shadow-lg"
                  : "bg-white/15 text-white hover:bg-white hover:text-slate-900"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>0877 1020 8822</span>
              <ArrowUpRight className="w-3 h-3 opacity-70" />
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none ${
                isScrolled ? "text-slate-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop & Panel */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-slate-950/80 backdrop-blur-sm z-40 transition-opacity">
          <div className="bg-white text-slate-900 p-6 flex flex-col gap-5 shadow-2xl border-t border-slate-100 rounded-b-2xl">
            <nav className="flex flex-col gap-4 font-semibold text-base py-2">
              {[
                { label: "Koleksi Mobil Geely", href: "#models" },
                { label: "Bandingkan tipe", href: "#comparison" },
                { label: "Kalkulator Kredit", href: "#calculator" },
                { label: "Keuntungan Dealer", href: "#benefits" },
                { label: "Lokasi Dealer BSD", href: "#about" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-700 hover:text-slate-900 border-b border-slate-50 pb-2 flex justify-between items-center"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-blue text-white font-bold"
              >
                <Phone className="w-4 h-4" />
                <span>Hubungi Sales (0877-1020-8822)</span>
              </a>
              <div className="text-center text-xs text-slate-400">
                PT Dwi Putra Motor • Geely Astra Biz BSD
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
