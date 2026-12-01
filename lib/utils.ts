import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number | string): string {
  const numeric = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(numeric);
}

export function getPortalLoginUrl(): string {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return `${process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")}/login`;
  }
  if (typeof window !== "undefined") {
    if (window.location.hostname.endsWith(".vercel.app")) {
      return "https://smartdolfin-portal.vercel.app/login";
    }
    return `${window.location.origin}/login`;
  }
  return "https://smartdolfin-portal.vercel.app/login";
}
