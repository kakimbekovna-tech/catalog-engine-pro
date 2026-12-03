import type { AccentColor } from "@/types/catalog";

export interface AccentClasses {
  solid: string;
  solidHover: string;
  text: string;
  softBg: string;
  border: string;
  ring: string;
  softText: string;
}

const ACCENT_MAP: Record<AccentColor, AccentClasses> = {
  emerald: {
    solid: "bg-emerald-600",
    solidHover: "hover:bg-emerald-700",
    text: "text-emerald-700",
    softBg: "bg-emerald-50",
    border: "border-emerald-500",
    ring: "ring-emerald-500",
    softText: "text-emerald-600",
  },
  blue: {
    solid: "bg-blue-600",
    solidHover: "hover:bg-blue-700",
    text: "text-blue-700",
    softBg: "bg-blue-50",
    border: "border-blue-500",
    ring: "ring-blue-500",
    softText: "text-blue-600",
  },
  violet: {
    solid: "bg-violet-600",
    solidHover: "hover:bg-violet-700",
    text: "text-violet-700",
    softBg: "bg-violet-50",
    border: "border-violet-500",
    ring: "ring-violet-500",
    softText: "text-violet-600",
  },
  amber: {
    solid: "bg-amber-600",
    solidHover: "hover:bg-amber-700",
    text: "text-amber-700",
    softBg: "bg-amber-50",
    border: "border-amber-500",
    ring: "ring-amber-500",
    softText: "text-amber-600",
  },
  rose: {
    solid: "bg-rose-600",
    solidHover: "hover:bg-rose-700",
    text: "text-rose-700",
    softBg: "bg-rose-50",
    border: "border-rose-500",
    ring: "ring-rose-500",
    softText: "text-rose-600",
  },
};

export function getAccentClasses(accent: AccentColor): AccentClasses {
  return ACCENT_MAP[accent];
}

export const STATUS_COLOR_MAP: Record<
  "green" | "amber" | "blue" | "gray" | "purple",
  string
> = {
  green: "bg-emerald-100 text-emerald-800",
  amber: "bg-amber-100 text-amber-800",
  blue: "bg-sky-100 text-sky-800",
  gray: "bg-slate-100 text-slate-700",
  purple: "bg-violet-100 text-violet-800",
};
