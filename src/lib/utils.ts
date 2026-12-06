import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Spread onto links that leave the site. */
export const external = { target: '_blank', rel: 'noopener noreferrer' } as const
