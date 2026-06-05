export interface CarVariant {
  trim: string;
  price: number;
  highlightSpecs?: string[];
}

export interface TechnicalSpecs {
  power: string;       // e.g., "150 kW (201 HP)"
  torque: string;      // e.g., "310 Nm"
  batteryCapacity: string; // e.g., "62 kWh" or "1.5L Engine + Dedicated DHT"
  range: string;       // e.g., "475 km (CLTC)" or "1300 km Super Hybrid"
  acceleration: string; // e.g., "6.9 seconds"
  topSpeed: string;    // e.g., "180 km/h"
  dimensions: string;  // L x W x H dimensions
}

export interface CarModel {
  id: string;
  name: string;
  tagline: string;
  segment: string;
  propulsion: "Full EV" | "Super Hybrid (PHEV)";
  variants: CarVariant[];
  specs: TechnicalSpecs;
  keyFeatures: string[];
  colors: { name: string; hex: string }[];
  unsplashImage: string;
  galleryImages: string[];
}

export interface LeadFormInput {
  name: string;
  phone: string;
  modelInterest: string;
  variantInterest: string;
  testDrivePreferredDate: string;
  message?: string;
  consent: boolean;
}

export interface InstallmentPlan {
  dpAmount: number;
  dpPercentage: number;
  tenureYears: number;
  monthlyInstallment: number;
  interestRate: number;
}
