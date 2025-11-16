"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { CheckCircle, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PLAN_FEATURES, type PlanId } from "@/lib/stripe"
import confetti from "canvas-confetti"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const planId = searchParams.get("plan") as PlanId | null
  const [countdown, setCountdown] = useState(5)

  const plan = planId ? PLAN_FEATURES[planId] : null

  useEffect(() => {
    // Efeito de confetti
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#a855f7", "#ec4899", "#8b5cf6"],
      })
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#a855f7", "#ec4899", "#8b5cf6"],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()

    // Countdown para redirecionamento
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          router.push("/")
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [router])

  if (!plan) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Card de Sucesso */}
        <div className="bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-3xl p-12 text-center">
          {/* Ícone de Sucesso */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>

          {/* Título */}
          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">
            Pagamento Aprovado!
          </h1>

          {/* Mensagem */}
          <p className="text-xl text-purple-200 mb-8">
            Bem-vindo ao plano <span className="font-bold text-white">{plan.name}</span>! 🎉
          </p>

          {/* Detalhes da Assinatura */}
          <div className="bg-white/5 rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              Sua assinatura está ativa
            </h3>
            <div className="space-y-3 text-sm text-purple-200">
              <div className="flex justify-between">
                <span>Plano:</span>
                <span className="font-semibold text-white">{plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Valor:</span>
                <span className="font-semibold text-white">R$ {plan.price.toFixed(2)}/mês</span>
              </div>
              <div className="flex justify-between">
                <span>Próxima cobrança:</span>
                <span className="font-semibold text-white">
                  {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString("pt-BR")}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="font-semibold text-green-400">✓ Ativo</span>
              </div>
            </div>
          </div>

          {/* Benefícios */}
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-lg mb-3">Agora você tem acesso a:</h3>
            <ul className="space-y-2 text-sm text-left">
              {plan.features.slice(0, 4).map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Botões de Ação */}
          <div className="space-y-4">
            <Link href="/">
              <Button className="w-full h-14 text-lg font-bold rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                Começar a ouvir agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>

            <p className="text-sm text-purple-300">
              Redirecionando automaticamente em {countdown} segundos...
            </p>
          </div>

          {/* Informações Adicionais */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <p className="text-xs text-purple-300">
              Um email de confirmação foi enviado para você com todos os detalhes da sua assinatura.
            </p>
          </div>
        </div>

        {/* Link para Suporte */}
        <div className="mt-6 text-center">
          <p className="text-sm text-purple-300">
            Precisa de ajuda?{" "}
            <a href="#" className="text-white underline hover:text-purple-200">
              Entre em contato com o suporte
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
