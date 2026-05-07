export type SelectOption = {
  value: string
  label: string
}

export const AD_TYPES: SelectOption[] = [
  { value: 'billboard', label: 'Billboard' },
  { value: 'digital', label: 'Digital Screen' },
  { value: 'transit', label: 'Transit Ads' },
  { value: 'event', label: 'Event Venue' },
]

export const BUDGET_RANGES: SelectOption[] = [
  { value: 'under-10k', label: 'Under $10k' },
  { value: '10k-50k', label: '$10k - $50k' },
  { value: '50k-200k', label: '$50k - $200k' },
  { value: '200k-plus', label: '$200k+' },
]
