import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function convertToAscii(inputString: string) {
  return inputString.replace(/[^\x00-\x7F]+/g, "");
}

export function helper_k9p7<T>(x: T): T {
  return x;
}
