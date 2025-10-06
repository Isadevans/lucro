"use client"

import {Menu, ExternalLink, ArrowUp, Ticket, ShoppingCart, BarChart3, Minus, Plus} from "lucide-react"
import {Button} from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import {useState} from "react"

export default function RaffleDetailPage() {
    const [quantity, setQuantity] = useState(2)
    const pricePerTicket = 5.0

    const handleQuantityChange = (amount: number) => {
        const newQuantity = quantity + amount
        if (newQuantity >= 1) {
            setQuantity(newQuantity)
        }
    }

    const addQuantity = (amount: number) => {
        setQuantity(quantity + amount)
    }

    return (
        <div className="min-h-screen bg-[#F8F8FA]">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E8EB]">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-3xl">
                    <Link href="/" className="flex flex-col items-center">
                        <Image
                            src="/rifa-da-julinha.jpg"
                            alt="Campanha Salve a Julinha"
                            width={60}
                            height={60}
                            priority/></Link>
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
            <main className="mt-[72px] container mx-auto px-4 py-8 max-w-3xl">
                <div className="grid md:grid-cols-3  gap-4">
                    {/* Left Column - Campaign Image */}
                    <div className="bg-white col-span-2 rounded-lg overflow-hidden shadow-sm border border-[#E5E8EB]">
                        <div className="relative w-full aspect-video h-full">
                            <Image
                                src="/julinha-campanha.jpeg"
                                alt="Rifa TERA Completo 0 KM ou 140 Mil no PIX"
                                priority
                                fill
                                className="object-cover"

                            />                        </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="space-y-6">
                        {/* Title and Price */}
                        <div className="bg-white rounded-lg p-6 border border-[#E5E8EB]">
                            <h1 className="text-[#0D0C22] font-bold text-2xl mb-2">RIFA TERA COMPLETO 0 KM OU 140 MIL NO
                                PIX</h1>
                            <p className="text-[#828791] text-sm">
                                Por apenas <span className="text-[#0D0C22] font-bold text-lg">R$ 5,00</span>
                            </p>
                        </div>

                        {/* Countdown Timer */}
                        <div className=" bg-white rounded-lg p-6 border border-[#E5E8EB]">
                            <p className="text-[#828791] text-sm mb-3">Sorteio em:</p>
                            <div className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="text-[#0D0C22] font-bold text-4xl">10</div>
                                    <div className="text-[#828791] text-xs">dias</div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="text-[#0D0C22] font-bold text-4xl">19</div>
                                    <div className="text-[#828791] text-xs">horas</div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="text-[#0D0C22] font-bold text-4xl">21</div>
                                    <div className="text-[#828791] text-xs">minutos</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Prizes Section */}
                <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
                    <h2 className="text-[#0D0C22] font-bold text-xl mb-4">Prêmios:</h2>
                    <div className="space-y-3">
                        <div className="flex items-start gap-2">
                            <span className="text-xl">🏅</span>
                            <div>
                                <span className="text-[#0D0C22] font-semibold">1º ganhador(s):</span>
                                <p className="text-[#828791]">Volkswagen Tera Highline ou 140 Mil no Pix</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description Section */}
                <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
                    <h2 className="text-[#0D0C22] font-bold text-xl mb-4">Descrição:</h2>
                    <div className="space-y-4 text-[#828791]">
                        <div className="flex items-start gap-2">
                            <span className="text-xl">🚗</span>
                            <p>
                                <span className="text-[#0D0C22] font-semibold">Prêmio Principal</span>: um Tera 0 km ou
                                140 Mil no Pix a
                                partir de 2 bilhetes. Sorteio dia 15/10/25.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-xl">💰</span>
                            <p>
                                <span className="text-[#0D0C22] font-semibold">Prêmios da Semana</span>: R$ 1 mil a
                                partir de 3
                                bilhetes; R$ 5 mil a partir de 5 bilhetes; R$ 8 mil a partir de 10 bilhetes. Sorteio dia
                                11/10 para
                                compras entre 04/10 e 10/10.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="text-xl">🏍️</span>
                            <p>
                                <span className="text-[#0D0C22] font-semibold">Maior Comprador</span>: uma moto Honda
                                Start 160cc 0km
                                para quem comprar mais bilhetes até o final da rifa.
                            </p>
                        </div>
                        <div className="mt-4">
                            <p>
                                <span className="text-[#0D0C22] font-semibold">Destinatário Pix</span>: Alan Domingues
                                Santos. Dúvidas?{" "}
                                <span className="text-[#0D0C22] font-semibold">Chame no WhatsApp</span>.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tickets Section */}
                <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className=" p-2 rounded">
                                <Ticket className="w-6 h-6 text-white"/>
                            </div>
                            <div>
                                <h2 className="text-[#0D0C22] font-bold text-xl">Bilhetes</h2>
                                <p className="text-[#828791] text-sm">Selecione a quantidade que deseja comprar</p>
                            </div>
                        </div>
                        {/*<Button*/}
                        {/*    variant="outline"*/}
                        {/*    className="bg-[#F9BBD4] border-[#F9BBD4] text-[#0D0C22] hover:bg-[#f7a8c9] hover:border-[#f7a8c9] text-sm"*/}
                        {/*>*/}
                        {/*    <ShoppingCart className="w-4 h-4 mr-2"/>*/}
                        {/*    Ver meus bilhetes*/}
                        {/*</Button>*/}
                    </div>

                    {/* Quantity Selector Buttons */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <button
                            onClick={() => addQuantity(3)}
                            className="bg-[#EDEDF1] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-4 px-6 text-center transition-colors"
                        >
                            <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
                            <div className="text-2xl font-bold">+3</div>
                        </button>
                        <button
                            onClick={() => addQuantity(5)}
                            className="bg-white border-2 border-[#F9BBD4] hover:bg-[#FFF5EB] text-[#0D0C22] rounded-lg py-4 px-6 text-center transition-colors relative"
                        >
                            <div
                                className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#F9BBD4] hover:bg-[#f7a8c9] text-black font-lighter text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
                                Mais popular
                            </div>
                            <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
                            <div className="text-2xl font-bold">+5</div>
                        </button>
                        <button
                            onClick={() => addQuantity(10)}
                            className="bg-[#EDEDF1] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-4 px-6 text-center transition-colors"
                        >
                            <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
                            <div className="text-2xl font-bold">+10</div>
                        </button>
                        <button
                            onClick={() => addQuantity(20)}
                            className="bg-[#EDEDF1] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-4 px-6 text-center transition-colors"
                        >
                            <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
                            <div className="text-2xl font-bold">+20</div>
                        </button>
                        <button
                            onClick={() => addQuantity(100)}
                            className="bg-[#EDEDF1] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-4 px-6 text-center transition-colors"
                        >
                            <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
                            <div className="text-2xl font-bold">+100</div>
                        </button>
                        <button
                            onClick={() => addQuantity(500)}
                            className="bg-[#EDEDF1] hover:bg-[#E5E5ED] text-[#0D0C22] rounded-lg py-4 px-6 text-center transition-colors"
                        >
                            <div className="text-xs text-[#828791] mb-1">SELECIONAR</div>
                            <div className="text-2xl font-bold">+500</div>
                        </button>
                    </div>

                    {/* Manual Quantity Input */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <button
                            onClick={() => handleQuantityChange(-1)}
                            className="w-10 h-10 flex items-center justify-center bg-[#EDEDF1] hover:bg-[#E5E5ED] rounded-lg text-[#0D0C22]"
                        >
                            <Minus className="w-5 h-5"/>
                        </button>
                        <div className="bg-[#EDEDF1] rounded-lg px-12 py-3 min-w-[120px] text-center">
                            <span className="text-[#0D0C22] font-bold text-xl">{quantity}</span>
                        </div>
                        <button
                            onClick={() => handleQuantityChange(1)}
                            className="w-10 h-10 flex items-center justify-center bg-[#EDEDF1] hover:bg-[#E5E5ED] rounded-lg text-[#0D0C22]"
                        >
                            <Plus className="w-5 h-5"/>
                        </button>
                    </div>

                    {/* Participate Button */}
                    <Link href={`/rifa/1/checkout`}>
                        <Button
                            className="w-full bg-[#F9BBD4] hover:bg-[#f7a8c9] text-[#0D0C22] font-semibold text-lg py-6 rounded-lg">
                            Participar (R$ {(quantity * pricePerTicket).toFixed(2)})
                        </Button>
                    </Link>
                </div>

                {/* Top Buyers Section */}
                <div className="mt-4 bg-white rounded-lg p-6 border border-[#EDEDF1]">
                    <div className="flex items-center gap-3 mb-6">
                        <BarChart3 className="w-6 h-6 text-[#0D0C22]"/>
                        <h2 className="text-[#0D0C22] font-bold text-xl">Maiores compradores</h2>
                    </div>

                    <div className="space-y-4">
                        {[
                            {position: "1º", name: "Keitson Fernandes"},
                            {position: "2º", name: "Fernanda Maciel de Paulo"},
                            {position: "3º", name: "Douglas Antonio Soares De Souza"},
                            {position: "4º", name: "Fabricio Miranda Pereira"},
                            {position: "5º", name: "Jose Roberto"},
                            {position: "6º", name: "Sebastião Silvério Nunes da Costa"},
                            {position: "7º", name: "Luiz Antônio mendes da silva junior"},
                            {position: "8º", name: "Vivian Teixeira"},
                            {position: "9º", name: "Sueli Quintão Batista"},
                            {position: "10º", name: "Willian Ferreira"},
                        ].map((buyer) => (
                            <div key={buyer.position} className="flex items-center gap-4 py-2">
                                <span className="text-[#0D0C22] font-bold text-xl min-w-[40px]">{buyer.position}</span>
                                <span className="text-[#0D0C22]">{buyer.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white mt-12 py-8 border-t border-[#E5E8EB]">
                <div className="container flex mx-auto px-4 max-w-3xl justify-between w-full ">
                    <div className="flex flex-col gap-2">
                    <h3 className="text-[#0D0C22] font-semibold text-lg mb-4 text-start">Informações</h3>
                    <div className="flex flex-col items-start space-y-2 mb-6">
                        <a href="#" className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                            <span>Termos de uso</span>
                            <ExternalLink className="w-3 h-3"/>
                        </a>
                        <a href="#" className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                            <span>Política de privacidade</span>
                            <ExternalLink className="w-3 h-3"/>
                        </a>
                    </div>

                        <div className="flex items-center gap-4">
                            <span className="text-[#828791] text-xs">Plataforma desenvolvida por</span>
                            <div className="flex gap-1 items-center ">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#fb8c00" viewBox="0 0 24 24"><path fill="#ffffff" d="m3.3 5.8l14.3-1.5 1.4 14.3-14.2 1.4z"></path><path d="M24 0v3.71l-.22.01c-.96.05-1.78.73-2.03 1.67-.07.23-.09.67-.05.9.07.48.28.89.61 1.23.4.42.95.66 1.52.68l.17.01v3.78l-.05.01c-.15.03-.48.14-.59.2-.57.29-1 .82-1.17 1.43-.05.19-.06.24-.06.58 0 .35.01.39.06.58.06.24.24.59.37.77.33.43.82.75 1.33.85l.11.02v3.44l-11.97 2.05C5.45 23.05.05 23.97.04 23.98 0 23.98 0 23.5 0 14.06 0 8.6.01 4.14.02 4.14c0 0 5.4-.93 11.99-2.07C18.6.93 23.99 0 24 0zM12.48 6.4c-.49.04-.66.06-4.44.71l-1.46.25v5.63c0 4.49.01 5.62.03 5.62.01-.01.71-.13 1.55-.27l1.53-.26v-2.13c0-2 0-2.12.04-2.13.1-.03.96-.16 1.13-.17.71-.05 1.13.15 1.55.76.08.1.48.79.91 1.53.42.74.78 1.35.79 1.36.01.02 3.28-.53 3.3-.55 0 0-.47-.84-1.55-2.69-.51-.88-.86-1.31-1.3-1.6-.26-.17-.65-.31-.88-.31-.06 0-.03-.02.17-.12 1.11-.59 1.75-1.37 1.97-2.42.05-.23.05-.29.05-.74 0-.53-.02-.71-.14-1.06-.29-.86-.99-1.31-2.18-1.41-.27-.02-.74-.02-1.07 0z"></path><path d="M11.27 8.68c-.07.01-.46.07-.85.14-.39.07-.71.12-.72.12-.01 0-.01.65-.01 1.44v1.43l.06-.01c.03-.01.34-.06.71-.12.95-.17 1.21-.24 1.55-.42.4-.22.64-.53.73-.98.06-.29.05-.75-.03-.98-.11-.33-.28-.5-.61-.59-.14-.04-.62-.06-.83-.03z"></path></svg>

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
