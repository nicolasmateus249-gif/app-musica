"use client"

import { Check, Sparkles, Zap, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

const plans = [
  {
    id: "free",
    name: "Gratuito",
    price: "R$ 0",
    period: "/mês",
    description: "Para quem está começando",
    icon: Sparkles,
    color: "from-gray-400 to-gray-600",
    features: [
      "Anúncios entre as músicas",
      "Qualidade de áudio padrão",
      "Shuffle play",
      "Acesso a milhões de músicas",
    ],
    limitations: [
      "Pulos limitados",
      "Sem downloads",
      "Sem modo offline",
    ],
    buttonText: "Plano Atual",
    buttonVariant: "outline" as const,
  },
  {
    id: "premium",
    name: "Premium",
    price: "R$ 19,90",
    period: "/mês",
    description: "O mais popular",
    icon: Zap,
    color: "from-purple-500 to-pink-500",
    popular: true,
    features: [
      "Sem anúncios",
      "Qualidade de áudio alta",
      "Pulos ilimitados",
      "Download de músicas",
      "Modo offline",
      "Letras em tempo real",
      "Acesso a podcasts exclusivos",
    ],
    buttonText: "Assinar Premium",
    buttonVariant: "default" as const,
  },
  {
    id: "family",
    name: "Família",
    price: "R$ 34,90",
    period: "/mês",
    description: "Até 6 contas",
    icon: Crown,
    color: "from-yellow-400 to-orange-500",
    features: [
      "Todos os benefícios Premium",
      "Até 6 contas Premium",
      "Controle parental",
      "Playlist familiar",
      "Gerenciamento de contas",
      "Endereço único",
    ],
    buttonText: "Assinar Família",
    buttonVariant: "default" as const,
  },
]

export default function PlansPage() {
  const router = useRouter()
  const { toast } = useToast()

  const handleSubscribe = (planId: string) => {
    if (planId === "free") {
      toast({
        title: "Plano Gratuito",
        description: "Você já está no plano gratuito!",
      })
      return
    }

    // Redirecionar para página de checkout
    router.push(`/checkout?plan=${planId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-black/20">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
              SoundWave
            </span>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Voltar ao App
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
          Escolha Seu Plano
        </h1>
        <p className="text-xl text-purple-200 max-w-2xl mx-auto">
          Desfrute de música ilimitada com qualidade premium. Cancele quando quiser.
        </p>
      </section>

      {/* Plans Grid */}
      <section className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 backdrop-blur-xl border-2 transition-all duration-300 hover:scale-[1.02] ${
                  plan.popular
                    ? "bg-white/20 border-white/40 shadow-2xl shadow-purple-500/50"
                    : "bg-white/10 border-white/20 hover:bg-white/15"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Mais Popular
                  </div>
                )}

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Plan Info */}
                <div className="mb-6">
                  <h3 className="text-3xl font-black mb-2">{plan.name}</h3>
                  <p className="text-purple-200 mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black">{plan.price}</span>
                    <span className="text-purple-200">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations?.map((limitation, index) => (
                    <li key={`limit-${index}`} className="flex items-start gap-3 opacity-60">
                      <span className="w-5 h-5 flex-shrink-0 mt-0.5 text-center">✕</span>
                      <span className="text-sm line-through">{limitation}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  className={`w-full py-6 text-lg font-bold rounded-2xl transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl"
                      : plan.buttonVariant === "outline"
                      ? "bg-white/10 hover:bg-white/20 border-2 border-white/30"
                      : "bg-white/20 hover:bg-white/30"
                  }`}
                  variant={plan.buttonVariant}
                >
                  {plan.buttonText}
                </Button>
              </div>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-purple-200 mb-4">
            Todos os planos incluem acesso a milhões de músicas e podcasts
          </p>
          <p className="text-sm text-purple-300">
            Cancele quando quiser. Termos e condições aplicam-se.
          </p>
        </div>
      </section>
    </div>
  )
}
