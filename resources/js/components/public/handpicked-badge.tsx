import { cn } from '@/lib/utils';
import React from 'react'

type BadgeVariant = | 'mountains'
  | 'city'
  | 'sports'
  | 'adventurous'
  | 'luxury'
  | 'beach'
  | 'solo'
  | 'budget';
interface BadgeProps {
    variant: BadgeVariant,
    children: React.ReactNode
}
const colors: Record<BadgeVariant, string> = {
  mountains:   'bg-green-100 text-green-800',
  city:        'bg-blue-100 text-blue-800',
  sports:      'bg-orange-100 text-orange-800',
  adventurous: 'bg-red-100 text-red-800',
  luxury:      'bg-purple-100 text-purple-800',
  beach:       'bg-cyan-100 text-cyan-800',
  solo:        'bg-pink-100 text-pink-800',
  budget:      'bg-amber-100 text-amber-800',
}
export const  HandpickedBadge:React.FC<BadgeProps>=({variant, children}) =>{
  return (
     <span
      className={cn(
        'inline-block rounded-full px-3 py-1 text-sm font-medium',
        colors[variant]
      )}
    >
      {children}
    </span>
  )
}

