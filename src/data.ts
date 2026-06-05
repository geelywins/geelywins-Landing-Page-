import { CarModel } from "./types";

export const CARS_DATA: CarModel[] = [
  {
    id: "ex2",
    name: "Geely EX2",
    tagline: "The Smart Urban Compact EV",
    segment: "B-Segment Compact Crossover EV",
    propulsion: "Full EV",
    variants: [
      {
        trim: "EX2 Pro",
        price: 239900000,
        highlightSpecs: ["Range 320 Km", "Fast Charge 30%", "7-inch Instrument Cluster"]
      },
      {
        trim: "EX2 Max",
        price: 269900000,
        highlightSpecs: ["Range 410 Km", "Panorama Glass Roof", "10.2-inch Infotainment screen"]
      }
    ],
    specs: {
      power: "70 kW (95 HP)",
      torque: "150 Nm",
      batteryCapacity: "32.2 kWh - 41.5 kWh",
      range: "Up to 410 Km (CLTC)",
      acceleration: "9.2 seconds (0-50 km/h)",
      topSpeed: "135 km/h",
      dimensions: "4,005 x 1,760 x 1,575 mm",
    },
    keyFeatures: [
      "Ultra High-Strength Steel Body",
      "Dynamic regenerative brake system",
      "Wireless Smartphone Projection",
      "Smart Entry & Touch Start System",
      "Spacious cargo with foldable rear seats",
      "HD Rear Parking Camera with sensors"
    ],
    colors: [
      { name: "Polar White", hex: "#FFFFFF" },
      { name: "Cyber Grey", hex: "#7E8284" },
      { name: "Teal Forest", hex: "#0E5B53" },
      { name: "Peach Blossom", hex: "#F3A194" }
    ],
    unsplashImage: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: "ex5",
    name: "Geely EX5",
    tagline: "The Premium Intelligent Family SUV",
    segment: "C-Segment Midsize Premium EV SUV",
    propulsion: "Full EV",
    variants: [
      {
        trim: "EX5 Pro",
        price: 475000000,
        highlightSpecs: ["Range 440 Km (WLTP)", "19-inch Aerodynamic wheels", "Flyme Auto System"]
      },
      {
        trim: "EX5 Max",
        price: 505000000,
        highlightSpecs: ["Range 510 Km (WLTP)", "Level 2.5 ADAS Active Safety", "Premium 16-speaker Sound System"]
      }
    ],
    specs: {
      power: "160 kW (218 HP)",
      torque: "320 Nm",
      batteryCapacity: "49.52 kWh - 60.22 kWh Aegis Short Blade Battery",
      range: "Up to 510 Km (WLTP)",
      acceleration: "6.9 seconds (0-100 km/h)",
      topSpeed: "180 km/h",
      dimensions: "4,615 x 1,901 x 1,670 mm",
    },
    keyFeatures: [
      "Aegis Short Blade Battery (Highest Safety Rating)",
      "Next-Gen Flyme Auto Cockpit (15.4-inch 2.5K Screen)",
      "Full Advanced Driver Assistance System (ADAS) with 17 active features",
      "Zero-Gravity Ventilated Massage Seats with Nappa Leather",
      "W-HUD Panoramic Head-Up Display",
      "Dual Chamber Smart Air Suspension System"
    ],
    colors: [
      { name: "Aurora Blue", hex: "#0F2E59" },
      { name: "Obsidian Black", hex: "#1A1A1A" },
      { name: "Satin Silver", hex: "#C0C0C0" },
      { name: "Eco Green", hex: "#5D7363" }
    ],
    unsplashImage: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: "starray",
    name: "Geely Starray EM-i",
    tagline: "The Next-Gen Ultra-Range Super Hybrid",
    segment: "Next-Gen Futuristic PHEV SUV",
    propulsion: "Super Hybrid (PHEV)",
    variants: [
      {
        trim: "Starray EM-i Standard",
        price: 499000000,
        highlightSpecs: ["Combined Range 1,430 Km", "1.5L NordThor Hybrid System", "Co-Pilot Entertainment Dashboard"]
      }
    ],
    specs: {
      power: "Combined 241 HP (Engine + Electric Motor)",
      torque: "390 Nm Combined",
      batteryCapacity: "19.1 kWh Aegis LFP + 1.5L Ultra-Efficient Engine",
      range: "143 km Battery range / 1,430 km Combined",
      acceleration: "7.5 seconds (0-100 km/h)",
      topSpeed: "200 km/h",
      dimensions: "4,670 x 1,900 x 1,705 mm",
    },
    keyFeatures: [
      "NordThor 1.5L Dedicated Hybrid Engine (44.26% Thermal Efficiency)",
      "Next-Gen EM-i Dual Motor Driving Technology",
      "13.2-inch Vertical Cloud Dashboard + 25.6-inch AR-HUD",
      "Starburst LED light bar grill & Cosmic-Scythe Tail lights",
      "Ultra-low Fuel Consumption (3.8L / 100 Km)",
      "Premium Harman Kardon Headrest Speakers Surround audio"
    ],
    colors: [
      { name: "Nebula Grey", hex: "#4A4D51" },
      { name: "Luminous White", hex: "#ECEFF2" },
      { name: "Cosmo Black", hex: "#08090A" },
      { name: "Interstellar Red", hex: "#8A1C22" }
    ],
    unsplashImage: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=600&auto=format&fit=crop"
    ]
  }
];

export const DEALER_INFO = {
  brand: "Geely",
  address: "BSD City, Tangerang (Kawasan Astra Biz Center BSD / Dekat ICE BSD)",
  fullAddress: "Kawasan Commercial BSD Unit 1-A, BSD City, Tangerang, Banten",
  dealerName: "Geely BSD",
  ptName: "PT Dwi Putra Motor",
  whatsappNumber: "087710208822",
  whatsappFormatted: "+6287710208822",
  instagram: "@geelywins",
  instagramUrl: "https://instagram.com/geelywins",
  youtube: "@geelywindps",
  youtubeUrl: "https://youtube.com/@geelywindps",
  workingHours: [
    { day: "Senin - Jumat", hours: "08:30 - 18:00 WIB" },
    { day: "Sabtu", hours: "08:30 - 16:00 WIB" },
    { day: "Minggu (Hari Libur)", hours: "10:00 - 15:00 WIB (Showroom Buka)" }
  ],
  benefits: [
    {
      title: "Garansi Baterai Seumur Hidup",
      description: "Garansi First-Owner Lifetime Aegis Battery & Drive Motor untuk kenyamanan terdepan."
    },
    {
      title: "Jaringan Bengkel Resmi BSD",
      description: "Fasilitas service 3S (Sales, Service, Spareparts) modern terbesar di kawasan BSD Tangerang."
    },
    {
      title: "Free Wall Charger / Home Charging",
      description: "Free instalasi dan charger orisinil Geely 7kW untuk setiap pemesanan seri EX."
    },
    {
      title: "Pilihan Pembiayaan Ringan",
      description: "DP ringan mulai dari 10% atau bunga 0% bekerja sama dengan leasing ternama."
    }
  ]
};
