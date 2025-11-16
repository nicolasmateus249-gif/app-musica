// Configuração do Stripe para processar pagamentos

export const STRIPE_PRICE_IDS = {
  free: null, // Plano gratuito não precisa de price_id
  premium: process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID,
  family: process.env.NEXT_PUBLIC_STRIPE_FAMILY_PRICE_ID,
}

export const PLAN_FEATURES = {
  free: {
    name: 'Gratuito',
    price: 0,
    features: [
      'Anúncios entre as músicas',
      'Qualidade de áudio padrão',
      'Shuffle play',
      'Acesso a milhões de músicas',
    ],
    limitations: [
      'Pulos limitados',
      'Sem downloads',
      'Sem modo offline',
    ],
  },
  premium: {
    name: 'Premium',
    price: 19.90,
    features: [
      'Sem anúncios',
      'Qualidade de áudio alta',
      'Pulos ilimitados',
      'Download de músicas',
      'Modo offline',
      'Letras em tempo real',
      'Acesso a podcasts exclusivos',
    ],
  },
  family: {
    name: 'Família',
    price: 34.90,
    features: [
      'Todos os benefícios Premium',
      'Até 6 contas Premium',
      'Controle parental',
      'Playlist familiar',
      'Gerenciamento de contas',
      'Endereço único',
    ],
  },
}

export type PlanId = keyof typeof PLAN_FEATURES
