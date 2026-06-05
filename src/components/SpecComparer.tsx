import { ShieldCheck, Crosshair, ArrowRight } from "lucide-react";
import { format } from "path";
import { DEALER_INFO } from "../data";

export default function SpecComparer() {
  const specsList = [
    { label: "Kategori Mobil", key: "class", ex2: "Compact Crossover Urban", ex5: "Premium SUV Medium", starray: "Futuristic Family PHEV SUV" },
    { label: "Sistem Penggerak", key: "propulsion", ex2: "Pure Battery Electric (Full EV)", ex5: "Pure Battery Electric (Full EV)", starray: "Super Hybrid (Plug-in PHEV)" },
    { label: "Jarak Tempuh Maksimal", key: "range", ex2: "320 - 410 Km (CLTC)", ex5: "440 - 510 Km (WLTP)", starray: "1,430 Km (Combined Electric + Gas)" },
    { label: "Kapasitas Baterai", key: "battery", ex2: "32.22 kWh / 41.50 kWh", ex5: "49.52 kWh / 60.22 kWh Aegis LFP", starray: "19.1 kWh Aegis LFP + 1.5L NordThor" },
    { label: "Tenaga Maksimum", key: "power", ex2: "95 Horsepower (HP)", ex5: "218 Horsepower (HP)", starray: "241 Combined Horsepower (HP)" },
    { label: "Torsi Puncak", key: "torque", ex2: "150 Newton Meter (Nm)", ex5: "320 Newton Meter (Nm)", starray: "390 Combined Newton Meter (Nm)" },
    { label: "Akselerasi (0-100 km/h)", key: "acceleration", ex2: "9.2s (Skala perkotaan 0-50km)", ex5: "6.9 Detik", starray: "7.5 Detik" },
    { label: "Dimensi Kendaraan", key: "dimensions", ex2: "4,005 x 1,760 x 1,575 mm", ex5: "4,615 x 1,901 x 1,670 mm", starray: "4,670 x 1,900 x 1,705 mm" },
    { label: "Sistem Hiburan Utama", key: "entertainment", ex2: "10.2\" Smart Display Pro", ex5: "15.4\" 2.5K Flyme Auto Display", starray: "13.2\" Vertical Cloud Screen" },
    { label: "Asisten ADAS Active Safety", key: "adas", ex2: "Standar sensor mundur & kamera HD", ex5: "Level 2.5 ADAS (17 Fitur aktif)", starray: "Advanced ADAS + AR-HUD" },
    { label: "Kisaran Harga OTR Mulai Dari", key: "price", ex2: "Rp 239.900.000", ex5: "Rp 475.000.000", starray: "Rp 499.000.000" }
  ];

  const getWhatsAppCompareMessage = () => {
    const text = `Halo Geely BSD PT Dwi Putra Motor. Saya sedang membandingkan unit Geely EX2, EX5, dan Starray EM-i. Mohon kirimkan e-brodur lengkap dan daftar promo diskon bulan ini. Terimakasih.`;
    return `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="comparison" className="py-24 bg-slate-50 border-t border-b border-slate-100" style={{ contentVisibility: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-brand-blue uppercase block mb-3">
            Specs Matrix
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 uppercase">
            Bandingkan Tipe Kendaraan
          </h2>
          <p className="mt-4 text-slate-500 font-light text-sm">
            Mana unit Geely yang paling cocok dengan gaya hidup Anda? Periksa perbedaan fitur, performa, dan harga secara langsung.
          </p>
        </div>

        {/* Desktop Specifications Table (With Horizontal Scroll on Mobile) */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden">
          <div className="overflow-x-auto min-w-full">
            <table className="w-full text-left border-collapse table-fixed min-w-[800px]">
              
              {/* Table Header Row */}
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-6 px-6 text-sm font-bold tracking-widest uppercase text-slate-400 w-1/4">
                    Spesifikasi Model
                  </th>
                  <th className="py-6 px-4 w-1/4">
                    <div className="flex flex-col">
                      <span className="text-xs text-brand-blue uppercase font-bold tracking-wider">Compact Crossover</span>
                      <span className="text-lg font-display font-extrabold">Geely EX2</span>
                      <span className="text-[10px] text-slate-400 font-light italic mt-0.5">Sangat Lincah di Perkotaan</span>
                    </div>
                  </th>
                  <th className="py-6 px-4 w-1/4 border-l border-white/5">
                    <div className="flex flex-col">
                      <span className="text-xs text-brand-blue uppercase font-bold tracking-wider">Premium EV SUV</span>
                      <span className="text-lg font-display font-extrabold">Geely EX5</span>
                      <span className="text-[10px] text-slate-400 font-light italic mt-0.5">Flagship Luxury Keluarga</span>
                    </div>
                  </th>
                  <th className="py-6 px-4 w-1/4 border-l border-white/5">
                    <div className="flex flex-col">
                      <span className="text-xs text-brand-blue uppercase font-bold tracking-wider">PHEV Super Hybrid</span>
                      <span className="text-lg font-display font-extrabold">Geely Starray EM-i</span>
                      <span className="text-[10px] text-slate-400 font-light italic mt-0.5">Jarak Tempuh s/d 1430 KM</span>
                    </div>
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-slate-100 text-sm">
                {specsList.map((row, index) => {
                  const isHighlightRow = row.key === "range" || row.key === "price";
                  return (
                    <tr
                      key={row.key}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                      }`}
                    >
                      <td className="py-4 px-6 font-semibold text-slate-700 border-r border-slate-100">
                        {row.label}
                      </td>
                      <td className={`py-4 px-4 font-medium ${isHighlightRow ? "text-brand-blue font-extrabold" : "text-slate-600"}`}>
                        {row.ex2}
                      </td>
                      <td className={`py-4 px-4 font-medium border-l border-slate-100 ${isHighlightRow ? "text-brand-blue font-extrabold" : "text-slate-600"}`}>
                        {row.ex5}
                      </td>
                      <td className={`py-4 px-4 font-medium border-l border-slate-100 ${isHighlightRow ? "text-brand-blue font-extrabold" : "text-slate-600"}`}>
                        {row.starray}
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>

          {/* Prompt banner under table */}
          <div className="bg-slate-900 text-white p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">Butuh Informasi Lebih Lengkap?</h4>
                <p className="text-xs text-slate-400">Dapatkan brosur spesifikasi teknis lengkap format PDF khusus masing-masing unit.</p>
              </div>
            </div>
            <a
              href={getWhatsAppCompareMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue text-white font-bold font-display text-xs tracking-wider uppercase hover:bg-white hover:text-brand-blue transition-colors cursor-pointer"
            >
              <span>Unduh Brosur Lengkap (PDF)</span>
              <ArrowRight className="w-4 h-4 text-current" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
