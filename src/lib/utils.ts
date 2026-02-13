import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function transformChar(char: string): string {
  const code = char.charCodeAt(0);
  // Lowercase letters
  if (code >= 97 && code <= 122) { // a-z
    return String.fromCharCode(((code - 97 + 2) % 26) + 97);
  }
  // Uppercase letters
  if (code >= 65 && code <= 90) { // A-Z
    return String.fromCharCode(((code - 65 + 2) % 26) + 65);
  }
  // Numbers
  if (code >= 48 && code <= 57) { // 0-9
    return String.fromCharCode(((code - 48 + 2) % 10) + 48);
  }
  // Other characters are returned as is
  return char;
}

export function transformString(input: string): string {
  if (!input) return "";
  return input.split('').map(transformChar).join('');
}
