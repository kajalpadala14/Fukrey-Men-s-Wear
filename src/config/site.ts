export interface StoreSettings {
  storeName: string;
  tagline: string;
  description: string;
  address: string;
  mapsUrl: string;
  phone: string;
  phoneHref: string;
  timings: string;
  timingsNote: string;
  whatsappUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  rating: string;
  reviewCount: number;
}

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: "FUKREY MEN'S WEAR",
  tagline: "Style That Defines You.",
  description:
    "Discover trendy men's clothing, casual outfits, sportswear and footwear at affordable prices. Visit us in Bijapur, Chhattisgarh.",
  address: "Main Road, Near Collector Office, Bijapur, CG – 494444",
  mapsUrl:
    "https://maps.google.com/?q=Fukrey+men%27s+wear+Main+Road+Near+Collector+Office+Bijapur+Chhattisgarh+494444",
  phone: "+91 62612 42614",
  phoneHref: "tel:+916261242614",
  timings: "Monday – Sunday | 9 AM – 10 PM*",
  timingsNote: "*Listed timings; confirm before publishing.",
  whatsappUrl:
    "https://wa.me/916261242614?text=Hi%20Fukrey%20Men%27s%20Wear%2C%20I%20want%20to%20know%20about%20your%20collection.",
  instagramUrl: "",
  facebookUrl: "",
  rating: "4.2",
  reviewCount: 21,
};

export const SITE_CONFIG = {
  name: "FUKREY MEN'S WEAR",
  shortName: "FUKREY",
  location: "Bijapur, Chhattisgarh",
  currency: "INR",
  shipping: {
    freeThreshold: 999,
    standardCharge: 79,
  },
} as const;
