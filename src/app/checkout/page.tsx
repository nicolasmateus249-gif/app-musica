"use client"

import { Suspense } from "react"
import { CreditCard, Lock, Check, ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import { PLAN_FEATURES, type PlanId } from "@/lib/stripe"
import { useSearchParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"

function CheckoutContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { toast } = useToast()
  const planId = searchParams.get("plan") as PlanId | null

  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    email: "",
  })

  const plan = planId && planId in PLAN_FEATURES ? PLAN_FEATURES[planId] : null

  useEffect(() => {
    if (!planId || planId === "free" || !plan) {
      router.push("/plans")
    }
  }, [planId, plan, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    let formattedValue = value

    // Formatação do número do cartão
    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
        .slice(0, 19)
    }

    // Formatação da data de validade
    if (name === "expiryDate") {
      formattedValue = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1/$2")
        .slice(0, 5)
    }

    // Formatação do CVV
    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4)
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Validações básicas
      if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, "").length < 16) {
        throw new Error("Número do cartão inválido")
      }

      if (!formData.cardName) {
        throw new Error("Nome do titular é obrigatório")
      }

      if (!formData.expiryDate || formData.expiryDate.length < 5) {
        throw new Error("Data de validade inválida")
      }

      if (!formData.cvv || formData.cvv.length < 3) {
        throw new Error("CVV inválido")
      }

      if (!formData.email || !formData.email.includes("@")) {
        throw new Error("Email inválido")
      }

      // Simular processamento de pagamento
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simular ID de usuário (em produção, viria da autenticação)
      const userId = "user_demo_123"

      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          planId,
          userId,
          email: formData.email,
        }),
      })

      if (response.ok) {
        toast({
          title: "Pagamento aprovado! 🎉",
          description: `Bem-vindo ao plano ${plan?.name}!`,
        })

        // Redirecionar para página de sucesso
        setTimeout(() => {
          router.push("/success?plan=" + planId)
        }, 1500)
      } else {
        throw new Error("Erro ao processar pagamento")
      }
    } catch (error) {
      console.error("Erro no pagamento:", error)
      toast({
        title: "Erro no pagamento",
        description: error instanceof Error ? error.message : "Tente novamente",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
          <p className="text-lg">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-black/20">
        <div className="container mx-auto px-6 py-4">
          <Link href="/plans" className="inline-flex items-center gap-2 text-purple-200 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Voltar aos planos
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resumo do Pedido */}
          <div className="order-2 lg:order-1">
            <div className="bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-3xl p-8">
              <h2 className="text-3xl font-black mb-6">Resumo do Pedido</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-white/20">
                  <span className="text-lg">Plano {plan.name}</span>
                  <span className="text-2xl font-bold">R$ {plan.price.toFixed(2)}</span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-lg mb-3">Incluído no plano:</h3>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-purple-200">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-purple-200">Subtotal</span>
                  <span>R$ {plan.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-purple-200">Impostos</span>
                  <span>R$ 0,00</span>
                </div>
                <div className="border-t border-white/20 pt-3 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>R$ {plan.price.toFixed(2)}/mês</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-purple-200">
                <Lock className="w-4 h-4" />
                <span>Pagamento 100% seguro e criptografado</span>
              </div>
            </div>
          </div>

          {/* Formulário de Pagamento */}
          <div className="order-1 lg:order-2">
            <div className="bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-black">Pagamento</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300 h-12 rounded-xl"
                  />
                </div>

                {/* Número do Cartão */}
                <div className="space-y-2">
                  <Label htmlFor="cardNumber" className="text-sm font-semibold">
                    Número do Cartão
                  </Label>
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300 h-12 rounded-xl"
                  />
                </div>

                {/* Nome no Cartão */}
                <div className="space-y-2">
                  <Label htmlFor="cardName" className="text-sm font-semibold">
                    Nome no Cartão
                  </Label>
                  <Input
                    id="cardName"
                    name="cardName"
                    type="text"
                    placeholder="NOME COMPLETO"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-300 h-12 rounded-xl uppercase"
                  />
                </div>

                {/* Validade e CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate" className="text-sm font-semibold">
                      Validade
                    </Label>
                    <Input
                      id="expiryDate"
                      name="expiryDate"
                      type="text"
                      placeholder="MM/AA"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-purple-300 h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cvv" className="text-sm font-semibold">
                      CVV
                    </Label>
                    <Input
                      id="cvv"
                      name="cvv"
                      type="text"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-purple-300 h-12 rounded-xl"
                    />
                  </div>
                </div>

                {/* Botão de Pagamento */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 text-lg font-bold rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Pagar R$ {plan.price.toFixed(2)}
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-purple-300">
                  Ao confirmar o pagamento, você concorda com nossos{" "}
                  <a href="#" className="underline hover:text-white">
                    Termos de Serviço
                  </a>{" "}
                  e{" "}
                  <a href="#" className="underline hover:text-white">
                    Política de Privacidade
                  </a>
                </p>
              </form>
            </div>

            {/* Bandeiras de Cartão */}
            <div className="mt-6 flex items-center justify-center gap-4 opacity-60">
              <div className="text-xs text-purple-200">Aceitamos:</div>
              <div className="flex gap-2">
                <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center text-xs font-bold">
                  VISA
                </div>
                <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center text-xs font-bold">
                  MC
                </div>
                <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center text-xs font-bold">
                  ELO
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
          <p className="text-lg">Carregando checkout...</p>
        </div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  )
}
