import { supabase } from './supabase'
import type { PlanId } from './stripe'

// Verificar se usuário tem assinatura ativa
export async function getUserSubscription(userId: string) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Erro ao buscar assinatura:', error)
    return null
  }

  return data
}

// Criar nova assinatura
export async function createSubscription(
  userId: string,
  planId: PlanId,
  stripeSubscriptionId?: string,
  stripeCustomerId?: string
) {
  const now = new Date()
  const periodEnd = new Date(now)
  periodEnd.setMonth(periodEnd.getMonth() + 1)

  const { data, error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: userId,
      plan_id: planId,
      status: 'active',
      stripe_subscription_id: stripeSubscriptionId || null,
      stripe_customer_id: stripeCustomerId || null,
      current_period_start: now.toISOString(),
      current_period_end: periodEnd.toISOString(),
      cancel_at_period_end: false,
    })
    .select()
    .single()

  if (error) {
    console.error('Erro ao criar assinatura:', error)
    throw error
  }

  return data
}

// Atualizar assinatura existente
export async function updateSubscription(
  subscriptionId: string,
  updates: {
    plan_id?: PlanId
    status?: 'active' | 'canceled' | 'past_due' | 'trialing'
    cancel_at_period_end?: boolean
    current_period_end?: string
  }
) {
  const { data, error } = await supabase
    .from('subscriptions')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', subscriptionId)
    .select()
    .single()

  if (error) {
    console.error('Erro ao atualizar assinatura:', error)
    throw error
  }

  return data
}

// Cancelar assinatura
export async function cancelSubscription(subscriptionId: string) {
  return updateSubscription(subscriptionId, {
    status: 'canceled',
    cancel_at_period_end: true,
  })
}

// Verificar se usuário tem acesso a recursos premium
export async function hasFeatureAccess(
  userId: string,
  feature: 'no_ads' | 'high_quality' | 'downloads' | 'offline' | 'lyrics' | 'family'
): Promise<boolean> {
  const subscription = await getUserSubscription(userId)

  if (!subscription) {
    return false // Plano gratuito
  }

  const planId = subscription.plan_id as PlanId

  // Mapeamento de features por plano
  const featureMap: Record<string, PlanId[]> = {
    no_ads: ['premium', 'family'],
    high_quality: ['premium', 'family'],
    downloads: ['premium', 'family'],
    offline: ['premium', 'family'],
    lyrics: ['premium', 'family'],
    family: ['family'],
  }

  return featureMap[feature]?.includes(planId) || false
}
