
"use client"

import {
  Menu,
  ExternalLink,
  ArrowUp,
  Ticket,
  ShoppingCart,
  BarChart3,
  Minus,
  Plus,
  X,
  BadgePercent,
  MessageSquare, Award
} from "lucide-react"
import {Button} from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import {useState, useEffect, useRef} from "react"
import { useRouter } from "next/navigation" // Import useRouter

export default function RaffleDetailPage() {
  const MIN_QUANTITY = 10
  const BASE_PRICE_PER_TICKET = 10.0

  const [quantity, setQuantity] = useState(MIN_QUANTITY)
  const [pricePerTicket, setPricePerTicket] = useState(0)
  const [originalPrice, setOriginalPrice] = useState(0)
  const [showReset, setShowReset] = useState(false)
  const resetRef = useRef<HTMLDivElement>(null)
  const router = useRouter() // Initialize the router

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  useEffect(() => {
    const countdownDate = new Date("2025-10-19T20:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({days: 0, hours: 0, minutes: 0});
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft({days, hours, minutes});
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let newPrice;
    if (quantity >= 5000) {
      newPrice = 1.00;
    } else if (quantity >= 1000) {
      newPrice = 2.50;
    } else if (quantity >= 100) {
      newPrice = 5.00;
    } else if (quantity >= 10) {
      newPrice = 7.50;
    } else {
      newPrice = BASE_PRICE_PER_TICKET;
    }
    setPricePerTicket(newPrice);
    setOriginalPrice(quantity * BASE_PRICE_PER_TICKET);
  }, [quantity]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (resetRef.current && !resetRef.current.contains(event.target as Node)) {
        setShowReset(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [resetRef]);

  const handleQuantityChange = (amount: number) => {
    const newQuantity = quantity + amount
    if (newQuantity >= MIN_QUANTITY) {
      setQuantity(newQuantity)
    }
  }

  const addQuantity = (amount: number) => {
    setQuantity(quantity + amount)
  }

  const resetQuantity = () => {
    setQuantity(MIN_QUANTITY);
    setShowReset(false);
  }

  // Function to save data to localStorage and navigate
  const handleParticipateClick = () => {
    const totalPrice = quantity * pricePerTicket;
    const raffleData = {
      quantity,
      totalPrice,
    };
    // The localStorage is only accessible on the client-side.
    localStorage.setItem("raffleData", JSON.stringify(raffleData));
    // Programmatically navigate to the checkout page.
    router.push("/rifa/1/checkout");
  };

  return (
    <div className="min-h-screen bg-[#F8F8FA]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white ">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-3xl">
          <Link href="/" className="flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="#fb8c00" viewBox="0 0 24 24"><path fill="#ffffff" d="m3.3 5.8l14.3-1.5 1.4 14.3-14.2 1.4z"></path><path d="M24 0v3.71l-.22.01c-.96.05-1.78.73-2.03 1.67-.07.23-.09.67-.05.9.07.48.28.89.61 1.23.4.42.95.66 1.52.68l.17.01v3.78l-.05.01c-.15.03-.48.14-.59.2-.57.29-1 .82-1.17 1.43-.05.19-.06.24-.06.58 0 .35.01.39.06.58.06.24.24.59.37.77.33.43.82.75 1.33.85l.11.02v3.44l-11.97 2.05C5.45 23.05.05 23.97.04 23.98 0 23.98 0 23.5 0 14.06 0 8.6.01 4.14.02 4.14c0 0 5.4-.93 11.99-2.07C18.6.93 23.99 0 24 0zM12.48 6.4c-.49.04-.66.06-4.44.71l-1.46.25v5.63c0 4.49.01 5.62.03 5.62.01-.01.71-.13 1.55-.27l1.53-.26v-2.13c0-2 0-2.12.04-2.13.1-.03.96-.16 1.13-.17.71-.05 1.13.15 1.55.76.08.1.48.79.91 1.53.42.74.78 1.35.79 1.36.01.02 3.28-.53 3.3-.55 0 0-.47-.84-1.55-2.69-.51-.88-.86-1.31-1.3-1.6-.26-.17-.65-.31-.88-.31-.06 0-.03-.02.17-.12 1.11-.59 1.75-1.37 1.97-2.42.05-.23.05-.29.05-.74 0-.53-.02-.71-.14-1.06-.29-.86-.99-1.31-2.18-1.41-.27-.02-.74-.02-1.07 0z"></path><path d="M11.27 8.68c-.07.01-.46.07-.85.14-.39.07-.71.12-.72.12-.01 0-.01.65-.01 1.44v1.43l.06-.01c.03-.01.34-.06.71-.12.95-.17 1.21-.24 1.55-.42.4-.22.64-.53.73-.98.06-.29.05-.75-.03-.98-.11-.33-.28-.5-.61-.59-.14-.04-.62-.06-.83-.03z"></path></svg>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-[#E5E8EB] text-[#0D0C22] hover:bg-[#F0F0F5] text-xs bg-transparent"
            >
              <Ticket className="w-4 h-4 mr-1"/>
              Campanhas
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-[#E5E8EB] text-[#0D0C22] hover:bg-[#F0F0F5] text-xs bg-transparent"
            >
              <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              Contato
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-[72px] container mx-auto py-8 max-w-3xl">
        <div className="grid md:grid-cols-5  gap-4">
          {/* Left Column - Campaign Image */}
          <div className="bg-white col-span-3 rounded-lg overflow-hidden shadow-sm border border-[#E5E8EB]">
            <div className="relative w-full aspect-video h-full">
              <Image
                src="https://rifei.imgix.net/uploads/images/shjoe31ltdy7dh8s2xl3gh1r.png?auto=format&ixlib=react-9.10.0&w=1946"
                alt="Rifa TERA Completo 0 KM ou 140 Mil no PIX"
                priority
                fill
                className="object-cover"

              /></div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6 col-span-2">
            {/* Title and Price */}
            <div className="bg-white rounded-lg p-6 border border-[#E5E8EB]">
              <h1 className="text-[#0D0C22] font-bold text-xl mb-2">FIAT TORO @JUNTOSPELOLIPE OU R$100.000,00 NO PIX
                PIX</h1>
              <p className="text-[#828791] text-sm">
                Participe e ajude o Lipe!
              </p>
            </div>

            {/* Countdown Timer */}
            <div className=" bg-white rounded-lg p-6 border border-[#E5E8EB]">
              <p className="text-[#828791] text-sm mb-3">Sorteio em:</p>
              <div className="flex w-full justify-evenly p-4 rounded-lg bg-gray-100 gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className="text-[#0D0C22] font-bold text-4xl">{String(timeLeft.days).padStart(2, '0')}</div>
                  <div className="text-[#828791] text-xs">dias</div>
                </div>
                <div className="flex flex-col items-center">
                  <div
                    className="text-[#0D0C22] font-bold text-4xl">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-[#828791] text-xs">horas</div>
                </div>
                <div className="flex flex-col items-center">
                  <div
                    className="text-[#0D0C22] font-bold text-4xl">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-[#828791] text-xs">minutos</div>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Promotions Section */}
        <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
          <div className="flex items-center gap-3 mb-4">
            <BadgePercent className="text-[#0d0c22]"/>
            <div>
              <h2 className="text-[#0D0C22] font-bold text-xl">Promoções</h2>
              <p className="text-[#828791] text-sm">Compre mais barato!</p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
            <div className="bg-green-100 text-green-800 p-2 rounded-lg text-center leading-snug">
              10 bilhetes ou mais por <span className="font-bold">R$ 7,50</span> cada <span
              className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">-25%</span>
            </div>
            <div className="bg-green-100 text-green-800 p-2 rounded-lg text-center leading-snug">
              100 bilhetes ou mais por <span className="font-bold">R$ 5,00</span> cada <span
              className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">-50%</span>
            </div>
            <div className="bg-green-100 text-green-800 p-2 rounded-lg text-center leading-snug">
              1000 bilhetes ou mais por <span className="font-bold">R$ 2,50</span> cada <span
              className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">-75%</span>
            </div>
            <div className="bg-green-100 text-green-800 p-2 rounded-lg text-center leading-snug">
              5000 bilhetes ou mais por <span className="font-bold">R$ 1,00</span> cada <span
              className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">-90%</span>
            </div>
          </div>
        </div>


        <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded ">
                <Ticket className="w-6 h-6 text-[#0D0C22]"/>
              </div>
              <div>
                <h2 className="text-[#0D0C22] font-bold text-xl">Bilhetes</h2>
                <p className="text-[#828791] text-sm">Selecione a quantidade que deseja comprar</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="bg-green-600 border-green-600 text-white hover:bg-green-700 hover:border-green-700 text-sm"
            >
              <ShoppingCart className="w-4 h-4 mr-2"/>
              Ver meus bilhetes
            </Button>
          </div>

          {/* Quantity Selector Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <button
              onClick={() => addQuantity(1)}
              className="bg-[#F8F8FA] border border-[#E5E8EB] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-3 px-4 text-center transition-colors"
            >
              <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
              <div className="text-xl font-bold">+1</div>
            </button>
            <button
              onClick={() => addQuantity(10)}
              className="bg-white border-2 border-green-500 hover:bg-green-50 text-[#0D0C22] rounded-lg py-3 px-4 text-center transition-colors relative"
            >
              <div
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-green-500 text-white font-bold text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
                Mais popular
              </div>
              <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
              <div className="text-xl font-bold">+10</div>
            </button>
            <button
              onClick={() => addQuantity(100)}
              className="bg-[#F8F8FA] border border-[#E5E8EB] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-3 px-4 text-center transition-colors"
            >
              <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
              <div className="text-xl font-bold">+100</div>
            </button>
            <button
              onClick={() => addQuantity(1000)}
              className="bg-[#F8F8FA] border border-[#E5E8EB] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-3 px-4 text-center transition-colors"
            >
              <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
              <div className="text-xl font-bold">+1000</div>
            </button>
          </div>

          {/* Manual Quantity Input */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="w-12 h-12 flex items-center justify-center bg-[#EDEDF1] hover:bg-[#E5E5ED] rounded-lg text-[#0D0C22] disabled:opacity-50"
              disabled={quantity <= MIN_QUANTITY}
            >
              <Minus className="w-5 h-5"/>
            </button>
            <div className="relative" ref={resetRef}>
              <div
                onClick={() => setShowReset(!showReset)}
                className="bg-[#EDEDF1] rounded-lg px-12 py-3 min-w-[120px] text-center cursor-pointer"
              >
                <span className="text-[#0D0C22] font-bold text-xl">{quantity}</span>
              </div>
              {showReset && (
                <div className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 z-10">
                  <button
                    onClick={resetQuantity}
                    className="flex items-center gap-2 bg-white shadow-lg border rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <X className="w-4 h-4"/>
                    Resetar
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => handleQuantityChange(1)}
              className="w-12 h-12 flex items-center justify-center bg-[#EDEDF1] hover:bg-[#E5E5ED] rounded-lg text-[#0D0C22]"
            >
              <Plus className="w-5 h-5"/>
            </button>
          </div>

          {/* Price before discount */}
          <div className="text-center mb-2 text-red-500">
            De <span className="line-through">R$ {originalPrice.toFixed(2).replace('.', ',')}</span> por
          </div>

          {/* Participate Button */}
          <div className="w-full flex justify-center items-centerk">
            {/* Changed Link to Button with onClick handler */}
            <Button
              onClick={handleParticipateClick}
              className="w-full px-8  max-w-[240px] bg-green-600 hover:bg-green-700 text-white font-semibold  p-6 rounded-lg">
              Participar (R$ {(quantity * pricePerTicket).toFixed(2).replace('.', ',')})
            </Button>
          </div>
        </div>
        {/* Prizes Section */}
        <div className="flex gap-2 items-center mt-4">
          <Award className="text-[#0D0C22]"/>

          <h2 className="text-[#0D0C22] font-bold text-xl ">Prêmios</h2>
        </div>
        <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <span className="text-xl">🏅</span>
              <div>
                <span className="text-[#0D0C22] font-semibold">1º ganhador(s):</span>
                <p className="text-[#828791]">
                  TORO 2024 OU R$100.000,00 NO PIX</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="flex gap-2 items-center mt-4">
          <MessageSquare className="text-[#0D0C22]"/>

          <h2 className="text-[#0D0C22] font-bold text-xl ">Descrição</h2>
        </div>
        <div className="mt-4 bg-white overflow-y-auto max-h-[400px] rounded-lg p-6 border border-[#EDEDF1]">
          <div className="space-y-4 text-[#0D0C22]">
            <p>💛 <strong>Rifa Solidária:</strong> Com apenas <strong>R$10,00 (DEZ REAIS)</strong> você pode ajudar
              o <strong>Lipe vencer a Duchenne</strong> e ainda concorrer a uma <strong>Toro 2024</strong> ou <strong>R$100.000,00
                (CEM MIL REAIS)</strong> no <strong>PIX</strong>. 💛</p><p>🚗 A <strong>Toro 2024</strong> que está sendo
            sorteada é o <strong>veículo da família</strong>. O ganhador pode escolher entre
            a <strong>Toro</strong> ou <strong>R$100.000,00 (CEM MIL REAIS)</strong> no <strong>PIX</strong>,
            diretamente na sua conta bancária. 💰</p><p>
            <span>🗓️ </span><strong><span>Como será o sorteio?</span></strong></p><p><span>O sorteio será</span><strong><span> no Instagram @juntospelolipe</span></strong><span>, siga o nosso perfil e não perca nenhuma atualização.</span>
          </p><p>👦🏻 <strong>Quem é o Lipe?</strong></p><p>O <strong>Lipe tem 11 anos</strong> e foi diagnosticado
            com <strong>Distrofia Muscular de Duchenne</strong>, uma doença <strong>genética rara, progressiva e
              degenerativa</strong>.</p><p>Aos poucos, ela vai <strong>paralisando todos os músculos</strong> do corpo
            dele. Até que um dia, <strong>os pulmões e o coração param</strong> e o levam à morte.</p><p>❤️‍🩹 <strong>Existe
            uma esperança.</strong></p><p>A única chance de salvar a vida do Lipe é um medicamento
            chamado <strong>Elevidys</strong>. Mas o custo dele é altíssimo: <strong>R$17.000.000,00 (DEZESSETE MILHÕES
              DE REAIS).</strong></p><p>🆘 Estamos em uma <strong>corrida contra o tempo</strong>, e só conseguiremos
            chegar lá com a <strong>sua ajuda</strong>.</p><p>🌟 <strong>Como participar?</strong></p><p>Com
            apenas <strong>R$10,00 (dez reais)</strong>, você garante um número para concorrer a uma <strong>Toro
              2024</strong>, que é o <strong>carro da nossa família</strong>, ou, se preferir, <strong>R$100.000,00 no
              PIX</strong>.</p><p>Mas o mais importante: você estará <strong>nos ajudando a dar uma nova chance para o
            Lipe.</strong></p><p>📢 <strong>Por que participar da rifa solidária?</strong></p><p>O <strong>tempo está
            passando rápido demais</strong>, e com ele, o <strong>Lipe está perdendo movimentos, força e qualidade de
            vida</strong>.</p><p>⚠️ Por favor, <strong>compre o máximo de números que puder</strong>. <strong>Compartilhe
            nossa história</strong> com seus amigos e familiares.<br/><strong>Precisamos da sua ajuda.</strong></p>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-white mt-12 py-8 border-t border-[#E5E8EB]">
        <div className="container flex mx-auto px-4 max-w-3xl justify-between w-full ">
          <div className="flex flex-col gap-2">
            <h3 className="text-[#0D0C22] font-semibold text-lg mb-4 text-start">Informações</h3>
            <div className="flex flex-col items-start space-y-2 mb-6">
              <a target="_blank" href="https://rifei.com.br/termos-de-uso"
                 className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                <span>Termos de uso</span>
                <ExternalLink className="w-3 h-3"/>
              </a>
              <a target="_blank" href="https://rifei.com.br/politica-de-privacidade"
                 className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                <span>Política de privacidade</span>
                <ExternalLink className="w-3 h-3"/>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[#828791] text-xs">Plataforma desenvolvida por</span>
              <div className="flex gap-1 items-center ">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#fb8c00" viewBox="0 0 24 24">
                  <path fill="#ffffff" d="m3.3 5.8l14.3-1.5 1.4 14.3-14.2 1.4z"></path>
                  <path
                    d="M24 0v3.71l-.22.01c-.96.05-1.78.73-2.03 1.67-.07.23-.09.67-.05.9.07.48.28.89.61 1.23.4.42.95.66 1.52.68l.17.01v3.78l-.05.01c-.15.03-.48.14-.59.2-.57.29-1 .82-1.17 1.43-.05.19-.06.24-.06.58 0 .35.01.39.06.58.06.24.24.59.37.77.33.43.82.75 1.33.85l.11.02v3.44l-11.97 2.05C5.45 23.05.05 23.97.04 23.98 0 23.98 0 23.5 0 14.06 0 8.6.01 4.14.02 4.14c0 0 5.4-.93 11.99-2.07C18.6.93 23.99 0 24 0zM12.48 6.4c-.49.04-.66.06-4.44.71l-1.46.25v5.63c0 4.49.01 5.62.03 5.62.01-.01.71-.13 1.55-.27l1.53-.26v-2.13c0-2 0-2.12.04-2.13.1-.03.96-.16 1.13-.17.71-.05 1.13.15 1.55.76.08.1.48.79.91 1.53.42.74.78 1.35.79 1.36.01.02 3.28-.53 3.3-.55 0 0-.47-.84-1.55-2.69-.51-.88-.86-1.31-1.3-1.6-.26-.17-.65-.31-.88-.31-.06 0-.03-.02.17-.12 1.11-.59 1.75-1.37 1.97-2.42.05-.23.05-.29.05-.74 0-.53-.02-.71-.14-1.06-.29-.86-.99-1.31-2.18-1.41-.27-.02-.74-.02-1.07 0z"></path>
                  <path
                    d="M11.27 8.68c-.07.01-.46.07-.85.14-.39.07-.71.12-.72.12-.01 0-.01.65-.01 1.44v1.43l.06-.01c.03-.01.34-.06.71-.12.95-.17 1.21-.24 1.55-.42.4-.22.64-.53.73-.98.06-.29.05-.75-.03-.98-.11-.33-.28-.5-.61-.59-.14-.04-.62-.06-.83-.03z"></path>
                </svg>

                <span className="text-black font-semibold text-sm">Rifei</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end justify-end gap-3 pt-6 border-t border-[#E5E8EB]">
            <button
              onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}
              className="flex items-center gap-2 bg-[#828791]/20 p-2 rounded-md  hover:text-[#0D0C22] text-black text-sm"
            >
              <ArrowUp className="w-4 h-4"/>
              <span>Voltar ao topo</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
