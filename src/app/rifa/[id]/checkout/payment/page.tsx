"use client"

import { Menu, Copy, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function PaymentPage() {
  const [copied, setCopied] = useState(false)

  const pixCode = "00020101021226830014BR.GOV.BCB.PIX25619qrcodespix.sejaefi.com.br/v2/79..."
  const basePrice = 10.0

  const handleCopy = () => {
    navigator.clipboard.writeText(pixCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#F8F8FA]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E8EB]">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-4xl">
          <Link href="/" className="text-[#828791] p-2">
            <Menu className="w-6 h-6" />
          </Link>
          <Link href="/" className="flex flex-col items-center">
            <Image
              src="/rifa-da-julinha.jpg"
              alt="Campanha Salve a Julinha"
              width={60}
              height={60}
              priority/>

          </Link>
          <div className="flex items-center gap-2 text-[#0D0C22] text-sm">
            <Clock className="w-4 h-4" />
            <span>19:48</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-[72px] container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
          {/* Left Column - Payment Section */}
          <div className="space-y-6">
            {/* Alert Box */}
            <div className="bg-[#FB8C00] rounded-lg p-6 text-white">
              <div className="flex items-start gap-3">
                <div className="bg-white rounded-full p-2 mt-1">
                  <svg
                    className="w-6 h-6 text-[#FB8C00]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-bold text-xl mb-1">Quase lá!</h2>
                  <p className="text-sm">Efetue o pagamento do seu pedido para garantir a sua participação</p>
                </div>
              </div>
            </div>

            {/* Copy PIX Code Section */}
            <div className="bg-white rounded-lg p-6 border border-[#EDEDF1]">
              <div className="flex items-center gap-2 mb-4">
                <Copy className="w-5 h-5 text-[#0D0C22]" />
                <h3 className="text-[#0D0C22] font-bold text-lg">Copie o código para pagar</h3>
              </div>

              <ol className="space-y-2 mb-4 text-[#828791] text-sm">
                <li className="flex gap-2">
                  <span className="font-semibold text-[#0D0C22]">1</span>
                  <span>Abra o aplicativo do seu banco.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-[#0D0C22]">2</span>
                  <span>Escolha pagar via Pix, e clique em código copia e cola.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-[#0D0C22]">3</span>
                  <span>Cole o código abaixo:</span>
                </li>
              </ol>

              <div className="flex items-center gap-2 bg-[#F8F8FA] rounded-lg p-4 border border-[#EDEDF1]">
                <code className="flex-1 text-[#0D0C22] text-sm break-all">{pixCode}</code>
                <Button onClick={handleCopy} size="sm" className="bg-[#FB8C00] hover:bg-[#e67e00] text-white shrink-0">
                  {copied ? "Copiado!" : "Copiar"}
                </Button>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-white rounded-lg p-6 border border-[#EDEDF1]">
              <div className="flex items-center gap-2 mb-4">
                <svg
                  className="w-5 h-5 text-[#0D0C22]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
                <h3 className="text-[#0D0C22] font-bold text-lg">Ou escaneie o QR code</h3>
              </div>

              <ol className="space-y-2 mb-6 text-[#828791] text-sm">
                <li className="flex gap-2">
                  <span className="font-semibold text-[#0D0C22]">1</span>
                  <span>Abra o aplicativo do seu banco.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-[#0D0C22]">2</span>
                  <span>Escolha pagar via Pix, e escaneie o código abaixo:</span>
                </li>
              </ol>

              <div className="flex flex-col items-center">
                <div className="bg-white p-4 rounded-lg border-2 border-[#EDEDF1]">
                  <div className="w-64 h-64 bg-[#F0F0F5] flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="white" />
                      {/* QR Code pattern simulation */}
                      <rect x="10" y="10" width="15" height="15" fill="black" />
                      <rect x="75" y="10" width="15" height="15" fill="black" />
                      <rect x="10" y="75" width="15" height="15" fill="black" />
                      <rect x="30" y="30" width="5" height="5" fill="black" />
                      <rect x="40" y="35" width="5" height="5" fill="black" />
                      <rect x="50" y="30" width="5" height="5" fill="black" />
                      <rect x="60" y="40" width="5" height="5" fill="black" />
                      <rect x="35" y="50" width="5" height="5" fill="black" />
                      <rect x="45" y="55" width="5" height="5" fill="black" />
                      <rect x="55" y="50" width="5" height="5" fill="black" />
                      <rect x="65" y="60" width="5" height="5" fill="black" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 text-[#828791] text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Pague e será creditado na hora</span>
                </div>
              </div>
            </div>

            {/* Order Details Section */}
            <div className="bg-white rounded-lg p-6 border border-[#EDEDF1]">
              <div className="flex items-center gap-2 mb-4">
                <svg
                  className="w-5 h-5 text-[#0D0C22]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                <h3 className="text-[#0D0C22] font-bold text-lg">Detalhes do pedido</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-[#828791]">Comprador(a): </span>
                  <span className="text-[#0D0C22]">Luiz Carlos Purger Queiroz Junior</span>
                </div>
                <div>
                  <span className="text-[#828791]">E-mail: </span>
                  <span className="text-[#0D0C22]">**********51@gmail.com</span>
                </div>
                <div>
                  <span className="text-[#828791]">Telefone: </span>
                  <span className="text-[#0D0C22]">**********838</span>
                </div>
                <div>
                  <span className="text-[#828791]">Status: </span>
                  <span className="text-[#FB8C00] font-semibold">Aguardando pagamento</span>
                </div>
                <div>
                  <span className="text-[#828791]">Data: </span>
                  <span className="text-[#0D0C22]">04/10/2025 às 23:55</span>
                </div>
                <div>
                  <span className="text-[#828791]">Bilhetes: </span>
                  <span className="text-[#0D0C22]">Disponíveis somente após realizar o pagamento</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-lg p-6 border border-[#EDEDF1]">
              <div className="flex items-start gap-3 mb-6">
                <Image
                  src="/julinha.png"
                  alt="Rifa"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-[#0D0C22] font-semibold text-sm leading-tight">
                    RIFA TERA COMPLETO 0 KM OU 140 MIL NO PIX
                  </h3>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#EDEDF1]">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-[#828791]">
                    <div className="w-5 h-5 rounded-full border-2 border-[#EDEDF1]" />
                    <span>Subtotal</span>
                  </div>
                  <span className="text-[#0D0C22]">R$ {basePrice.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between font-semibold pt-3 border-t border-[#EDEDF1]">
                  <div className="flex items-center gap-2 text-[#0D0C22]">
                    <span className="text-lg">$</span>
                    <span>Total</span>
                  </div>
                  <span className="text-[#0D0C22] text-lg">R$ {basePrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 py-6 border-t border-[#E5E8EB]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-center gap-4 text-sm text-[#828791]">
            <a href="#" className="hover:text-[#0D0C22]">
              Termos de uso
            </a>
            <span>•</span>
            <a href="#" className="hover:text-[#0D0C22]">
              Política de Privacidade
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
