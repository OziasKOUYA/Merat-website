import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const fcfaFormatter = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
export const fcfa = (n: number) => `${fcfaFormatter.format(n).replace(/ | /g, " ")} FCFA`;

export const dateLong = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
