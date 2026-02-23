import api from "../lib/api";

export type DestinationType = "single-country" | "region" | "global";

export interface Plan {
  id: string;
  data: string;
  price: number;
  popular?: boolean;
  validity?: string;
}

export interface Destination {
  id: string;
  slug: string;
  country: string;
  flag?: string;
  image?: string;
  type?: DestinationType;
}

export const DESTINATIONS: Destination[] = [];

// Backend response shape (from your curl):
// res.data = { success: true, data: { success: true, ... , data: [] } }
export async function fetchCountries() {
  const res = await api.get("/api/v1/zetexa/v1_countries"); // /// use v1_countries since you verified it works
  return res.data?.data?.data ?? []; // /// return the actual array
}

export async function fetchPackagesByCountry(
  country_code: string,
  min_price = 0,
  max_price = 1000
) {
  const res = await api.get("/api/v1/zetexa/package_by_country", {
    params: { country_code, min_price, max_price },
  });

  return res.data?.data ?? []; // /// return array (your curl showed `data: []`)
}