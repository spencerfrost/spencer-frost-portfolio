import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// shadcn-nuxt <2.9 generated this behind the `@/lib/utils` alias; newer
// versions expect the project to own it, as `components.json` declares.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
