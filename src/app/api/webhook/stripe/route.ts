import { NextRequest, NextResponse } from 'next/server'
import { createSubscription, updateSubscription } from '@/lib/subscription'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    
    // Aqui você verificaria a assinatura do webhook do Stripe
    // const sig = request.headers.get('stripe-signature')!
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
    // const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)

    // Simulação de evento do Stripe
    const event = JSON.parse(body)

    switch (event.type) {
      case 'checkout.session.completed': {
        // Criar assinatura no banco de dados
        const session = event.data.object
        await createSubscription(
          session.client_reference_id,
          session.metadata.plan_id,
          session.subscription,
          session.customer
        )
        break
      }

      case 'customer.subscription.updated': {
        // Atualizar status da assinatura
        const subscription = event.data.object
        await updateSubscription(subscription.id, {
          status: subscription.status,
          current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        })
        break
      }

      case 'customer.subscription.deleted': {
        // Cancelar assinatura
        const subscription = event.data.object
        await updateSubscription(subscription.id, {
          status: 'canceled',
        })
        break
      }

      default:
        console.log(`Evento não tratado: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Erro no webhook:', error)
    return NextResponse.json(
      { error: 'Erro ao processar webhook' },
      { status: 500 }
    )
  }
}
