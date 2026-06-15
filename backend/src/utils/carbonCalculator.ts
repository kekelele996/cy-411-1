import { ActivityCategory, ACTIVITY_CATEGORY_TYPES } from '../constants/activity';
import { logTemplate } from './logger';

export interface CarbonCalculationInput {
  category: ActivityCategory;
  amount: number;
  factorValue: number;
}

export function calculateCarbonValue(input: CarbonCalculationInput) {
  const categoryType = ACTIVITY_CATEGORY_TYPES[input.category];
  const rawValue = input.amount * input.factorValue;
  const carbonValue = Number((categoryType === 'reduction' ? -rawValue : rawValue).toFixed(2));
  logTemplate('info', 'ACTIVITY_CREATE_START', {
    userId: 0,
    category: input.category,
    subType: `factor:${input.factorValue}`
  });
  return carbonValue;
}

