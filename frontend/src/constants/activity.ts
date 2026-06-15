export enum ActivityCategory {
  TRANSPORT = 'transport',
  ENERGY = 'energy',
  FOOD = 'food',
  SHOPPING = 'shopping',
  WASTE = 'waste'
}

export const ACTIVITY_CATEGORY_LABELS: Record<ActivityCategory, string> = {
  [ActivityCategory.TRANSPORT]: '交通',
  [ActivityCategory.ENERGY]: '能源',
  [ActivityCategory.FOOD]: '餐饮',
  [ActivityCategory.SHOPPING]: '购物',
  [ActivityCategory.WASTE]: '回收'
};

export const ACTIVITY_CATEGORY_COLORS: Record<ActivityCategory, string> = {
  [ActivityCategory.TRANSPORT]: 'blue',
  [ActivityCategory.ENERGY]: 'gold',
  [ActivityCategory.FOOD]: 'green',
  [ActivityCategory.SHOPPING]: 'purple',
  [ActivityCategory.WASTE]: 'cyan'
};

export const ACTIVITY_CATEGORY_TYPES: Record<ActivityCategory, 'emission' | 'reduction'> = {
  [ActivityCategory.TRANSPORT]: 'emission',
  [ActivityCategory.ENERGY]: 'emission',
  [ActivityCategory.FOOD]: 'emission',
  [ActivityCategory.SHOPPING]: 'emission',
  [ActivityCategory.WASTE]: 'reduction'
};

