import { ActivityCategory, ACTIVITY_CATEGORY_TYPES } from '../constants/activity';
import { CarbonFactor } from '../types/entities';

export function calculateCarbonValue(category: ActivityCategory, amount: number, factor?: CarbonFactor | null) {
  if (!factor || factor.category !== category) return 0;
  const categoryType = ACTIVITY_CATEGORY_TYPES[category];
  const rawValue = amount * Number(factor.factorValue);
  return Number((categoryType === 'reduction' ? -rawValue : rawValue).toFixed(2));
}

