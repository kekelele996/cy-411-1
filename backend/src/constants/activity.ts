export enum ActivityCategory {
  TRANSPORT = 'transport',
  ENERGY = 'energy',
  FOOD = 'food',
  SHOPPING = 'shopping',
  WASTE = 'waste'
}

export const ACTIVITY_CATEGORY_LABELS: Record<ActivityCategory, string> = {
  [ActivityCategory.TRANSPORT]: 'Transport',
  [ActivityCategory.ENERGY]: 'Energy',
  [ActivityCategory.FOOD]: 'Food',
  [ActivityCategory.SHOPPING]: 'Food & shopping',
  [ActivityCategory.WASTE]: 'Waste & recycling'
};

export const ACTIVITY_CATEGORY_TYPES: Record<ActivityCategory, 'emission' | 'reduction'> = {
  [ActivityCategory.TRANSPORT]: 'emission',
  [ActivityCategory.ENERGY]: 'emission',
  [ActivityCategory.FOOD]: 'emission',
  [ActivityCategory.SHOPPING]: 'emission',
  [ActivityCategory.WASTE]: 'reduction'
};

export const ACTIVITY_CATEGORY_ERROR_FIELDS = {
  CATEGORY: 'Activity.category',
  SUB_TYPE: 'Activity.sub_type',
  CARBON_FACTOR_CATEGORY: 'CarbonFactor.category'
};

