import { Dumbbell, Flame, Plane, Shirt, Smartphone, Sparkles, TrendingUp, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import type { StoreIconKey } from '@/content/store';

/** Category icons, kept out of the content file so the data stays serialisable (icons are components). */
export const storeIcon: Record<StoreIconKey, LucideIcon> = {
  flame: Flame,
  dumbbell: Dumbbell,
  utensils: UtensilsCrossed,
  trending: TrendingUp,
  smartphone: Smartphone,
  shirt: Shirt,
  plane: Plane,
  sparkles: Sparkles,
};
