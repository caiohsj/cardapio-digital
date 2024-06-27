import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { countries } from "./countries";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(num: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    num,
  );
}

export function getCountryFlagByDialCode(code: string) {
  const country = Object.values(countries).find(country => country.dialCode == code);

  if (country) return country.flag;

  return null;
}
