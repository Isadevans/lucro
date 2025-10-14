
"use client"

import { Menu, Copy, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { QRCodeSVG } from "qrcode.react";
import io, { Socket } from 'socket.io-client'; // Import socket.io-client

export default function PaymentPage() {
  const [copied, setCopied] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // State to track payment confirmation

  // Effect to load data and connect to Socket.IO
  useEffect(() => {
    const savedData = localStorage.getItem("paymentData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setPaymentData(parsedData);

      // --- Socket.IO Connection ---
      const documentId = parsedData?.order?.documentId;
      if (!documentId) {
        console.error("Document ID not found in payment data.");
        return;
      }

      // Connect to the backend socket server
      // Ensure your backend URL is in an environment variable
      const socket: Socket = io(process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:1337');

      socket.on('connect', () => {
        console.log('Connected to Socket.IO server!');
        // Join the specific room for this payment
        socket.emit('join-room', documentId);
      });

      // Listen for the payment confirmation event
      socket.on('payment-confirmation', (data) => {
        console.log('Payment confirmation received:', data);
        if (data.documentId === documentId) {
          setPaymentStatus('paid');
        }
      });

      socket.on('disconnect', () => {
        console.log('Disconnected from Socket.IO server.');
      });

      // Cleanup on component unmount
      return () => {
        console.log('Disconnecting socket...');
        socket.disconnect();
      };
    }
  }, []); // Empty dependency array ensures this runs only once on mount

  const pixCode = paymentData?.pix?.qrcode || "Carregando código pix...";

  const handleCopy = () => {
    if (!pixCode) return;
    navigator.clipboard.writeText(pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // --- Conditional Rendering for Success State ---
  if (paymentStatus === 'paid') {
    return (
      <div className="min-h-screen bg-[#F8F8FA] flex flex-col">
        <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E8EB]">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-4xl">
            <Link href="/" className="text-[#828791] p-2">
              <Menu className="w-6 h-6"/>
            </Link>
            <Link href="/" className="flex flex-col items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="#fb8c00" viewBox="0 0 24 24"><path fill="#ffffff" d="m3.3 5.8l14.3-1.5 1.4 14.3-14.2 1.4z"></path><path d="M24 0v3.71l-.22.01c-.96.05-1.78.73-2.03 1.67-.07.23-.09.67-.05.9.07.48.28.89.61 1.23.4.42.95.66 1.52.68l.17.01v3.78l-.05.01c-.15.03-.48.14-.59.2-.57.29-1 .82-1.17 1.43-.05.19-.06.24-.06.58 0 .35.01.39.06.58.06.24.24.59.37.77.33.43.82.75 1.33.85l.11.02v3.44l-11.97 2.05C5.45 23.05.05 23.97.04 23.98 0 23.98 0 23.5 0 14.06 0 8.6.01 4.14.02 4.14c0 0 5.4-.93 11.99-2.07C18.6.93 23.99 0 24 0zM12.48 6.4c-.49.04-.66.06-4.44.71l-1.46.25v5.63c0 4.49.01 5.62.03 5.62.01-.01.71-.13 1.55-.27l1.53-.26v-2.13c0-2 0-2.12.04-2.13.1-.03.96-.16 1.13-.17.71-.05 1.13.15 1.55.76.08.1.48.79.91 1.53.42.74.78 1.35.79 1.36.01.02 3.28-.53 3.3-.55 0 0-.47-.84-1.55-2.69-.51-.88-.86-1.31-1.3-1.6-.26-.17-.65-.31-.88-.31-.06 0-.03-.02.17-.12 1.11-.59 1.75-1.37 1.97-2.42.05-.23.05-.29.05-.74 0-.53-.02-.71-.14-1.06-.29-.86-.99-1.31-2.18-1.41-.27-.02-.74-.02-1.07 0z"></path><path d="M11.27 8.68c-.07.01-.46.07-.85.14-.39.07-.71.12-.72.12-.01 0-.01.65-.01 1.44v1.43l.06-.01c.03-.01.34-.06.71-.12.95-.17 1.21-.24 1.55-.42.4-.22.64-.53.73-.98.06-.29.05-.75-.03-.98-.11-.33-.28-.5-.61-.59-.14-.04-.62-.06-.83-.03z"></path></svg>
            </Link>
            <div className="flex items-center gap-2 text-[#0D0C22] text-sm">
              <Clock className="w-4 h-4"/>
              <span>{new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
            </div>
          </div>
        </header>
        <main className="flex-grow flex items-center justify-center container mx-auto px-4 py-8 max-w-md">
          <div className="bg-white rounded-lg p-8 text-center shadow-lg">
            <div className="flex flex-col items-center">
              <CheckCircle className="w-20 h-20 text-green-500 mb-6"/>
              <h1 className="text-2xl font-bold text-[#0D0C22] mb-3">Pagamento Confirmado!</h1>
              <p className="text-[#828791] mb-8">
                Obrigado! Seu pagamento foi processado com sucesso. A julinha agradece.
              </p>
              <Link href="/" passHref>
                <Button className="w-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold py-3 rounded-lg">
                  Voltar para página inicial
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- Original JSX for Pending Payment State ---
  return (
    <div className="min-h-screen bg-[#F8F8FA]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E8EB]">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-4xl">
          <Link href="/" className="text-[#828791] p-2">
            <Menu className="w-6 h-6"/>
          </Link>
          <Link href="/" className="flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="#fb8c00" viewBox="0 0 24 24"><path fill="#ffffff" d="m3.3 5.8l14.3-1.5 1.4 14.3-14.2 1.4z"></path><path d="M24 0v3.71l-.22.01c-.96.05-1.78.73-2.03 1.67-.07.23-.09.67-.05.9.07.48.28.89.61 1.23.4.42.95.66 1.52.68l.17.01v3.78l-.05.01c-.15.03-.48.14-.59.2-.57.29-1 .82-1.17 1.43-.05.19-.06.24-.06.58 0 .35.01.39.06.58.06.24.24.59.37.77.33.43.82.75 1.33.85l.11.02v3.44l-11.97 2.05C5.45 23.05.05 23.97.04 23.98 0 23.98 0 23.5 0 14.06 0 8.6.01 4.14.02 4.14c0 0 5.4-.93 11.99-2.07C18.6.93 23.99 0 24 0zM12.48 6.4c-.49.04-.66.06-4.44.71l-1.46.25v5.63c0 4.49.01 5.62.03 5.62.01-.01.71-.13 1.55-.27l1.53-.26v-2.13c0-2 0-2.12.04-2.13.1-.03.96-.16 1.13-.17.71-.05 1.13.15 1.55.76.08.1.48.79.91 1.53.42.74.78 1.35.79 1.36.01.02 3.28-.53 3.3-.55 0 0-.47-.84-1.55-2.69-.51-.88-.86-1.31-1.3-1.6-.26-.17-.65-.31-.88-.31-.06 0-.03-.02.17-.12 1.11-.59 1.75-1.37 1.97-2.42.05-.23.05-.29.05-.74 0-.53-.02-.71-.14-1.06-.29-.86-.99-1.31-2.18-1.41-.27-.02-.74-.02-1.07 0z"></path><path d="M11.27 8.68c-.07.01-.46.07-.85.14-.39.07-.71.12-.72.12-.01 0-.01.65-.01 1.44v1.43l.06-.01c.03-.01.34-.06.71-.12.95-.17 1.21-.24 1.55-.42.4-.22.64-.53.73-.98.06-.29.05-.75-.03-.98-.11-.33-.28-.5-.61-.59-.14-.04-.62-.06-.83-.03z"></path></svg>
          </Link>
          <div className="flex items-center gap-2 text-[#0D0C22] text-sm">
            <Clock className="w-4 h-4"/>
            <span>{new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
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
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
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
                <Copy className="w-5 h-5 text-[#0D0C22]"/>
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
                <Button onClick={handleCopy} size="sm" className="bg-[#FB8C00] hover:bg-[#e67e00] text-white shrink-0"
                        disabled={!paymentData}>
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
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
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
                  {pixCode !== "Carregando código pix..." ? (
                    <QRCodeSVG value={pixCode} size={256}/>
                  ) : (
                    <div className="w-64 h-64 bg-[#F0F0F5] flex items-center justify-center">
                      <span>Carregando QR Code...</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-4 text-[#828791] text-sm">
                  <Clock className="w-4 h-4"/>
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
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
                <h3 className="text-[#0D0C22] font-bold text-lg">Detalhes do pedido</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-[#828791]">Comprador(a): </span>
                  <span className="text-[#0D0C22]">{paymentData?.customer?.name || "..."}</span>
                </div>
                <div>
                  <span className="text-[#828791]">E-mail: </span>
                  <span className="text-[#0D0C22]">{paymentData?.customer?.email || "..."}</span>
                </div>
                <div>
                  <span className="text-[#828791]">Telefone: </span>
                  <span className="text-[#0D0C22]">{paymentData?.customer?.phone || "..."}</span>
                </div>
                <div>
                  <span className="text-[#828791]">Status: </span>
                  <span className="text-[#FB8C00] font-semibold">Aguardando pagamento</span>
                </div>
                <div>
                  <span className="text-[#828791]">Data: </span>
                  <span className="text-[#0D0C22]">{formatDate(paymentData?.order?.createdAt)}</span>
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
                  src="https://rifei.imgix.net/uploads/images/shjoe31ltdy7dh8s2xl3gh1r.png?auto=format&ixlib=react-9.10.0&w=1946"
                  alt="Rifa TERA Completo 0 KM ou 140 Mil no PIX"
                  priority
                  fill
                  className="object-cover"
                />
                <div>
                  <h3 className="text-[#0D0C22] font-semibold text-sm leading-tight">
                    FIAT TORO @JUNTOSPELOLIPE OU R$100.000,00 NO PIX                  </h3>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#EDEDF1]">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-[#828791]">
                    <div className="w-5 h-5 rounded-full border-2 border-[#EDEDF1]"/>
                    <span>Subtotal</span>
                  </div>
                  <span className="text-[#0D0C22]">R$ {paymentData?.order?.total.toFixed(2) || "0.00"}</span>
                </div>

                <div className="flex items-center justify-between font-semibold pt-3 border-t border-[#EDEDF1]">
                  <div className="flex items-center gap-2 text-[#0D0C22]">
                    <span className="text-lg">$</span>
                    <span>Total</span>
                  </div>
                  <span className="text-[#0D0C22] text-lg">R$ {paymentData?.order?.total.toFixed(2) || "0.00"}</span>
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
