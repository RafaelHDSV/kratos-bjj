import { SITE } from '@/content/site'

export const PRICE_FIELDS = [
  {
    key: 'price_fundador',
    planId: 'fundador',
    label: 'Fundador',
    hint: 'Valor mensal do plano semestral de fundador (R$)'
  },
  {
    key: 'price_mensal',
    planId: 'mensal',
    label: 'Mensal',
    hint: 'Valor por mês (R$)'
  },
  {
    key: 'price_trimestral',
    planId: 'trimestral',
    label: 'Trimestral',
    hint: 'Valor do pacote de 3 meses (R$)'
  },
  {
    key: 'price_semestral',
    planId: 'semestral',
    label: 'Semestral',
    hint: 'Valor do pacote de 6 meses (R$)'
  }
] as const

export type PriceKey = (typeof PRICE_FIELDS)[number]['key']

export const DEFAULT_PRICES: Record<PriceKey, string> = {
  price_fundador: SITE.vipPrice,
  price_mensal: SITE.pricingPlans.find((p) => p.id === 'mensal')?.price ?? '100',
  price_trimestral:
    SITE.pricingPlans.find((p) => p.id === 'trimestral')?.price ?? '129',
  price_semestral:
    SITE.pricingPlans.find((p) => p.id === 'semestral')?.price ?? '149'
}

function cleanPrice(value: string | undefined, fallback: string) {
  const digits = (value ?? '').replace(/[^\d]/g, '')
  return digits || fallback
}

export function mergePrices(
  copy: Record<string, string> | undefined
): Record<PriceKey, string> {
  const src = copy ?? {}
  return {
    price_fundador: cleanPrice(src.price_fundador, DEFAULT_PRICES.price_fundador),
    price_mensal: cleanPrice(src.price_mensal, DEFAULT_PRICES.price_mensal),
    price_trimestral: cleanPrice(
      src.price_trimestral,
      DEFAULT_PRICES.price_trimestral
    ),
    price_semestral: cleanPrice(
      src.price_semestral,
      DEFAULT_PRICES.price_semestral
    )
  }
}

function ctaMessage(planId: string, price: string) {
  switch (planId) {
    case 'fundador':
      return `Olá! Quero ser aluno fundador da Kratos BJJ (R$ ${price}/mês no plano semestral).`
    case 'mensal':
      return `Olá! Tenho interesse no plano Mensal da Kratos BJJ (R$ ${price}/mês).`
    case 'trimestral':
      return `Olá! Tenho interesse no plano Trimestral da Kratos BJJ (R$ ${price}).`
    case 'semestral':
      return `Olá! Tenho interesse no plano Semestral da Kratos BJJ (R$ ${price}).`
    default:
      return `Olá! Tenho interesse na Kratos BJJ.`
  }
}

function faqPriceAnswer(prices: Record<PriceKey, string>) {
  return `Fundador: R$ ${prices.price_fundador}/mês no semestral, enquanto houver vaga. Demais alunos: R$ ${prices.price_mensal} mensal, R$ ${prices.price_trimestral} trimestral ou R$ ${prices.price_semestral} semestral — o mesmo valor para qualquer turma (Infantil, Adulto, Feminino ou Nogi).`
}

export type PricingPlan = {
  id: string
  name: string
  badge: string
  price: string
  pricePrefix: string
  priceSuffix: string
  period: string
  featured: boolean
  features: readonly string[]
  cta: string
  ctaMessage: string
}

export type ResolvedPricing = {
  prices: Record<PriceKey, string>
  vipPrice: string
  vipCtaMessage: string
  pricingPlans: PricingPlan[]
  faq: Array<{ q: string; a: string }>
}

export function resolvePricing(
  copy: Record<string, string> | undefined
): ResolvedPricing {
  const prices = mergePrices(copy)
  const pricingPlans: PricingPlan[] = SITE.pricingPlans.map((plan) => {
    const field = PRICE_FIELDS.find((f) => f.planId === plan.id)
    const price = field ? prices[field.key] : plan.price
    return {
      id: plan.id,
      name: plan.name,
      badge: plan.badge,
      price,
      pricePrefix: plan.pricePrefix,
      priceSuffix: plan.priceSuffix,
      period: plan.period,
      featured: plan.featured,
      features: plan.features,
      cta: plan.cta,
      ctaMessage: ctaMessage(plan.id, price)
    }
  })

  return {
    prices,
    vipPrice: prices.price_fundador,
    vipCtaMessage: ctaMessage('fundador', prices.price_fundador),
    pricingPlans,
    faq: SITE.faq.map((item) =>
      item.q === 'Quanto custa?'
        ? { q: item.q, a: faqPriceAnswer(prices) }
        : { q: item.q, a: item.a }
    )
  }
}
