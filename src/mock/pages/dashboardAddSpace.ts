export type SelectOption = {
  value: string
  label: string
}

export const ADD_SPACE_AD_TYPES: SelectOption[] = [
  { value: 'billboard', label: 'Billboard' },
  { value: 'digital', label: 'Digital Display' },
  { value: 'banner', label: 'Banner' },
  { value: 'transit', label: 'Transit' },
]

export const ADD_SPACE_BUDGETS: SelectOption[] = [
  { value: 'under-10k', label: 'Under ₹10k' },
  { value: '10k-50k', label: '₹10k - ₹50k' },
  { value: '50k-200k', label: '₹50k - ₹2L' },
  { value: '200k-plus', label: '₹2L+' },
]

export const ADD_SPACE_LOCATIONS: SelectOption[] = [
  { value: 'east-arcop', label: 'East Arcop City' },
  { value: 'grand-square', label: 'Grand Square Mall' },
  { value: 'downtown', label: 'Downtown Central' },
]

export const ADD_SPACE_VISIBILITY: SelectOption[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]
