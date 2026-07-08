import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStatusColor(status: string) {
  switch (status) {
    case 'bekliyor': return 'bg-yellow-100 text-yellow-800';
    case 'devam-ediyor': return 'bg-blue-100 text-blue-800';
    case 'tamamlandı': return 'bg-green-100 text-green-800';
    case 'ertelendi': return 'bg-gray-100 text-gray-800';
    case 'gecikmiş': return 'bg-red-100 text-red-800';
    case 'iptal-edildi': return 'bg-red-200 text-red-900';
    default: return 'bg-gray-100 text-gray-800';
  }
}





















