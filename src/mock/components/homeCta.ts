export type CtaVariant = 'primary' | 'secondary'

export const ctaGradients: Record<CtaVariant, string> = {
  primary: 'linear-gradient(135deg, #d48806 0%, #874d00 100%)',
  secondary: 'linear-gradient(135deg, #0056b3 0%, #002d5e 100%)',
}

export const ctaLightGradients: Record<CtaVariant, string> = {
  primary: 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)',
  secondary: 'linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%)',
}

export const ctaButtonColors: Record<CtaVariant, { bgcolor: string; color: string }> = {
  primary: { bgcolor: '#ff9900', color: 'white' },
  secondary: { bgcolor: '#0056b3', color: 'white' },
}
