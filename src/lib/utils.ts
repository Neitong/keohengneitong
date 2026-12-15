import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string, locale: "en-US" | "km-KH" = "en-US") {
  return new Date(date).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const khmerMonths: Record<string, string> = {
  Jan: "មករា",
  Feb: "កុម្ភៈ",
  Mar: "មីនា",
  Apr: "មេសា",
  May: "ឧសភា",
  Jun: "មិថុនា",
  Jul: "កក្កដា",
  Aug: "សីហា",
  Sep: "កញ្ញា",
  Oct: "តុលា",
  Nov: "វិច្ឆិកា",
  Dec: "ធ្នូ",
};

// "Aug 2025" -> "សីហា 2025", for the short dates in src/data
export function toKhmerMonth(date: string) {
  return date.replace(/^[A-Z][a-z]{2}/, (month) => khmerMonths[month] ?? month);
}

const compactNumberFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const standardNumberFormatter = new Intl.NumberFormat("en-US");

export function formatViews(views: number) {
  const safeViews = Math.max(0, Math.round(views));
  return safeViews < 1000
    ? standardNumberFormatter.format(safeViews)
    : compactNumberFormatter.format(safeViews);
}
