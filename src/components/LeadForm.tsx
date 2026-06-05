import React, { useState, useEffect } from "react";
import { DEALER_INFO } from "../data";
import { LeadFormInput } from "../types";
import { Calendar, Phone, CheckCircle2, User, ChevronRight, Sparkles, MessageSquare } from "lucide-react";

export default function LeadForm() {
  const [formData, setFormData] = useState<LeadFormInput>({
    name: "",
    phone: "",
    modelInterest: "Geely EX5",
    variantInterest: "EX5 Max (Rp 505.000.000)",
    testDrivePreferredDate: "",
    message: "",
    consent: true
  });

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");

  // Available variant trims dictionary for lead form convenience
  const getVariants = (model: string) => {
    switch (model) {
      case "Geely EX2":
        return [
          "EX2 Pro (Rp 239.900.000)",
          "EX2 Max (Rp 269.900.000)",
        ];
      case "Geely EX5":
        return [
          "EX5 Pro (Rp 475.000.000)",
          "EX5 Max (Rp 505.000.000)",
        ];
      case "Geely Starray EM-i":
        return [
          "Starray EM-i Standard (Rp 499.000.000)",
        ];
      default:
        return [];
    }
  };

  // Keep variant selection synchronized if user changes general model interest
  useEffect(() => {
    const list = getVariants(formData.modelInterest);
    if (list.length > 0) {
      setFormData(prev => ({ ...prev, variantInterest: list[0] }));
    }
  }, [formData.modelInterest]);

  // Handle direct custom WhatsApp generation
  const handleFormSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!formData.name.trim()) {
      setErrorText("Mohon masukkan nama lengkap Anda.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorText("Mohon masukkan nomor WhatsApp aktif Anda.");
      return;
    }
    if (!formData.testDrivePreferredDate) {
      setErrorText("Mohon pilih tanggal rencana test drive / penawaran.");
      return;
    }
    if (!formData.consent) {
      setErrorText("Anda harus menyetujui syarat persetujuan kontak.");
      return;
    }

    // Standard Indonesian phone cleaner
    let cleanPhone = formData.phone.replace(/[^0-9]/g, "");
    if (cleanPhone.startsWith("0")) {
      cleanPhone = "62" + cleanPhone.substring(1);
    }

    // Success state
    setFormSubmitted(true);

    const text = `Halo Geely BSD PT Dwi Putra Motor, saya resmi melayangkan formulir online dari website:
- Nama: ${formData.name}
- No Whatsapp: ${formData.phone}
- Minat Unit: ${formData.modelInterest}
- Tipe Varian: ${formData.variantInterest}
- Rencana Tanggal/Test Drive: ${formData.testDrivePreferredDate}
- Catatan Khusus: ${formData.message || "- none"}

Mohon segera hubungi saya untuk penjadwalan serta konfirmasi promo diskon eksklusif OTR BSD. Terima kasih!`;

    // Open WhatsApp in a direct tab
    setTimeout(() => {
      window.open(`https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-50 to-slate-100" style={{ contentVisibility: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Left Column: Direct info, contact shortcuts, corporate commitments */}
          <div className="lg:col-span-5 text-left flex flex-col gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest text-brand-blue uppercase block mb-3">
                Jadwalkan Kunjungan Anda
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 uppercase">
                Dapatkan Penawaran & Test Drive
              </h2>
              <p className="mt-4 text-slate-500 font-light text-sm leading-relaxed">
                Ingin merasakan langsung kenyamanan suspensi dan performa Aegis Battery Geely? Reservasi jadwal test drive atau konsultasi santai di dealer premium kami BSD Tangerang bebas antrean.
              </p>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 mt-1">
                  <Sparkles className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Unit Test Drive Lengkap</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Tersedia unit Geely EX2 dan EX5 siap dikemudikan di rute BSD Boulevard.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 mt-1">
                  <Calendar className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Bisa Test Drive Di Rumah (Home Service)</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Tim sales kami siap membawakan unit test drive langsung to alamat rumah/kantor Anda di sekitar Gading Serpong, BSD, Alam Sutera, & Jakarta.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Respon Whatsapp Instan</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Admin sales senior PT Dwi Putra Motor kami aktif 24 jam untuk melayani skema kredit & simulasi SPK.</p>
                </div>
              </div>

            </div>

            {/* Testimonial slider highlight / trust badge */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/50 shadow-sm mt-2">
              <p className="text-xs italic text-slate-600 leading-relaxed">
                "Pelayanan di Geely BSD PT Dwi Putra Motor sangat luar biasa. Unit EX5 langsung dikirim kerumah untuk test drive bersama keluarga. Proses STNK super cepat disupport sales senior!"
              </p>
              <div className="flex items-center gap-3 mt-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden font-display font-extrabold text-xs text-slate-700 flex items-center justify-center">
                  AR
                </div>
                <div>
                  <h5 className="text-[11px] font-bold text-slate-800">Andri Ramadhan</h5>
                  <span className="text-[9px] text-slate-400 block uppercase font-medium">Pembeli Pertama Geely EX5 Max - Serpong</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form Container */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-6 sm:p-8 relative overflow-hidden">
            
            {/* Form Success Animation Frame */}
            {formSubmitted ? (
              <div className="py-12 px-4 flex flex-col items-center justify-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-display font-extrabold text-slate-900 uppercase">
                  Registrasi Terkirim!
                </h3>
                <p className="text-slate-500 text-sm max-w-sm">
                  Terima kasih <span className="font-bold text-slate-800">{formData.name}</span>. Tim Geely BSD PT Dwi Putra Motor sedang menyusun simulasi promo Anda. Anda akan diagendakan ke chat WhatsApp kami secara otomatis...
                </p>
                <div className="w-16 h-1 bg-slate-100 rounded-full mt-4 overflow-hidden relative">
                  <div className="absolute inset-y-0 left-0 bg-brand-blue w-1/2 animate-infinite-loading" />
                </div>
              </div>
            ) : (
              // The Real Lead Form Action
              <form onSubmit={handleFormSubmission} className="flex flex-col gap-5 text-left">
                
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
                  <h3 className="font-display font-extrabold text-slate-900 text-lg uppercase tracking-wide">
                    Formulir Booking / Promo OTR BSD
                  </h3>
                </div>

                {errorText && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-xs text-rose-600 font-medium">
                    {errorText}
                  </div>
                )}

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    Nama Lengkap Anda
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>

                {/* Mobile Whatsapp */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 0812345678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  />
                </div>

                {/* Model and Trim Selection Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Model Geely Pilihan
                    </label>
                    <select
                      value={formData.modelInterest}
                      onChange={(e) => setFormData({ ...formData, modelInterest: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-brand-blue cursor-pointer"
                    >
                      <option value="Geely EX2">Geely EX2</option>
                      <option value="Geely EX5">Geely EX5</option>
                      <option value="Geely Starray EM-i">Geely Starray EM-i</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Varian / Trim
                    </label>
                    <select
                      value={formData.variantInterest}
                      onChange={(e) => setFormData({ ...formData, variantInterest: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-brand-blue cursor-pointer"
                    >
                      {getVariants(formData.modelInterest).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Schedule date picker */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Rencana Tanggal Kunjungan / Test Drive
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.testDrivePreferredDate}
                    onChange={(e) => setFormData({ ...formData, testDrivePreferredDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-brand-blue cursor-pointer"
                  />
                </div>

                {/* Special Message / request */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                    Catatan Khusus / Pertanyaan Tambahan (Opsional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tuliskan jika ingin skema DP tertentu, tukar tambah kendaraan lama, atau ingin test-drive dibawakan ke rumah Anda."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-brand-blue resize-none font-sans"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-2.5 pt-2">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue cursor-pointer mt-0.5"
                  />
                  <label htmlFor="consent" className="text-[11px] text-slate-500 leading-snug cursor-pointer select-none">
                    Saya mengizinkan pihak marketing sales **PT Dwi Putra Motor (Geely BSD)** untuk menghubungi nomor WhatsApp saya terkait penawaran harga, test drive, dan undangan VIP event.
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 mt-2 rounded-xl bg-brand-blue text-white font-bold font-display text-xs tracking-wider uppercase hover:bg-brand-blue-hover transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-blue/20"
                >
                  <span>Kirim Formulir via WhatsApp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

              </form>
            )}

            {/* Glowing style accent bottom right */}
            <div className="absolute -bottom-8 -right-8 w-16 h-16 rounded-full bg-brand-blue/20 blur-xl pointer-events-none" />

          </div>

        </div>

      </div>
    </section>
  );
}
