export const CATEGORIES = [
  'Electronics',
  'Furniture',
  'Vehicles',
  'Real Estate',
  'Jobs',
  'Services',
  'Fashion',
  'Sports',
  'Other',
] as const;

export type Category = (typeof CATEGORIES)[number];
