import {Menu, ExternalLink, ArrowUp, Ticket, Star, Calendar, } from "lucide-react"
import {Button} from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function RifaJulinhaPage() {
    return (
        <div className="min-h-screen bg-[#F8F8FA]">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E8EB]">
                <div className="container mx-auto px-4 py-2 flex items-center justify-between max-w-4xl">
                    <button className="text-[#828791] cursor-pointer p-2">
                        <Menu className="w-6 h-6"/>
                    </button>
                    <div className="flex flex-col items-center">
                        <Image
                            src="/rifa-da-julinha.jpg"
                            alt="Campanha Salve a Julinha"
                            width={60}
                            height={60}
                            priority/>
                    </div>
                    <div className="w-10"/>
                </div>
            </header>

            {/* Hero Banner */}
            <section className="mt-[72px] h-full w-full relative">
                <div className="w-full h-full overflow-hidden max-h-[500px]">
                  <div className="relative w-full h-full xl:h-[500px]">
                    <img
                      src="/julinha.png"
                      alt="Campanha Salve a Julinha"
                      className="
                    object-cover w-full h-full          /* Default (mobile) styles */
                    xl:absolute xl:bottom-0 xl:h-auto   /* XL and larger screens styles */
                "
                    />
                  </div>
                </div>
            </section>

          {/* Campanhas Section */}
          <section className="container mx-auto px-4 py-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="border border-[#0D0C22]/10 p-2  rounded-xl">
                        <Ticket className="w-6 h-6 text-[#0D0C22]"/>
                    </div>
                    <div>
                        <h2 className="text-[#0D0C22] font-bold text-2xl">Campanhas</h2>
                        <p className="text-[#828791] text-sm">Escolha sua sorte!</p>
                    </div>
                </div>

                {/* Campaign Card */}
                <div className="">
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg overflow-hidden shadow-sm border border-[#E5E8EB] w-full max-w-md hover:shadow-md transition-shadow"
                    >
                        <div className="relative w-full" style={{height: "350px"}}>
                            <Image
                                src="/julinha-campanha.jpeg"
                                alt="Rifa TERA Completo 0 KM ou 140 Mil no PIX"
                                fill
                                priority
                                className="object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-black text-lg">RIFA TERA COMPLETO 0 KM OU 140 MIL NO PIX</h3>
                            <div className="flex items-center text-gray-500 mt-2 text-xs font-lighter">
                                <Calendar className="w-4 h-4 mr-2"/>
                                <span>15/10/2025 às 19:00</span>
                            </div>
                            <div
                                className="mt-2 w-fit bg-[#22C55E] text-white text-center font-semibold py-1 px-2 rounded-md cursor-pointer text-xs">
                                Adquira já!
                            </div>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Últimos Sorteios Section */}
            <section className="container mx-auto px-4 py-8 max-w-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <Star className="text-3xl text-[#0D0C22]"/>
                    <h2 className="text-[#0D0C22] font-bold text-2xl">Últimos sorteios</h2>
                </div>

                {/* Raffle Cards */}
                <div className="space-y-4">
                    {/* Card 1 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/md2vtti4mfc56dckhgijmnpd.png?auto=format&ixlib=react-9.10.0&w=1946"
                                alt="2 Camisas Autografadas do Flamengo"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">2 Camisas Autografadas do
                                    Flamengo</h3>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-[#FB8C00]">🏅</span>
                                        <span className="text-[#828791]">1º lugar:</span>
                                        <span className="text-[#0D0C22] font-semibold">46180</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-[#FB8C00]">🏅</span>
                                        <span className="text-[#828791]">2º lugar:</span>
                                        <span className="text-[#0D0C22] font-semibold">04935</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 2 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/fyc1i7h2gjbdfdholwnzsbc9.jpg?auto=format&ixlib=react-9.10.0&w=1946"
                                alt="Violão Jorge e Mateus"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">Violão Jorge e Mateus</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">98495</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 3 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/dopti7cfqlbp9t8ctwupvqan.png?auto=format&ixlib=react-9.10.0&w=1946"
                                alt="Super Kit Beach Tennis"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">Super Kit Beach Tennis</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">5351</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 4 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/oshn5v3lab6bcewib8e1lkhu.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="RIFA SOLIDÁRIA DA JULINHA"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">RIFA SOLIDÁRIA DA JULINHA</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">0313702</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 5 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/fnvcd1bbd5g61w7sta3ns6y0.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="Rifa 03 Ingressos Show Gustavo Lima em BH"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">Rifa 03 Ingressos Show Gustavo
                                    Lima em BH</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">461</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 6 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/cmow62p0ckxxx1le7dg55kcz.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="Camisa da Seleção de Camarões Oficial"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">Camisa da Seleção de Camarões
                                    Oficial</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">8451</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 7 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/cgrkz0v549nzvq5ewsfbmi36.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="Camisa do Santos Autografada"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">Camisa do Santos
                                    Autografada</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">88186</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 8 */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/lto3oanpy333fozn1biv66r6.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="Camisas do São Paulo Autografadas + Brindes"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">
                                    Camisas do São Paulo Autografadas + Brindes
                                </h3>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-[#FB8C00]">🏅</span>
                                        <span className="text-[#828791]">1º lugar:</span>
                                        <span className="text-[#0D0C22] font-semibold">32577</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-[#FB8C00]">🏅</span>
                                        <span className="text-[#828791]">2º lugar:</span>
                                        <span className="text-[#0D0C22] font-semibold">47429</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 9 - Fluminense */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/z49yljjbdhmlx1kj8mslzdkk.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="Camisa do Fluminense Autografada"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">Camisa do Fluminense
                                    Autografada</h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">75474</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* Card 10 - Apartment */}
                    <Link
                        href="/rifa/1"
                        className="bg-white rounded-lg p-4 border border-[#E5E8EB] block hover:shadow-md transition-shadow"
                    >
                        <div className="flex gap-4">
                            <Image
                                src="https://rifei.imgix.net/uploads/images/jek3ffzyqq33uwo72bvka46x.png?auto=format&ixlib=react-9.10.0&w=181"
                                alt="Apartamento com Área Privativa"
                                width={80}
                                height={80}
                                className="rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1">
                                <h3 className="text-[#0D0C22] font-semibold text-lg mb-3">
                                    Apartamento com Área Privativa (Avaliado em R$ 450 mil)
                                </h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-[#FB8C00]">🏅</span>
                                    <span className="text-[#828791]">1º lugar:</span>
                                    <span className="text-[#0D0C22] font-semibold">88583</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>

            </section>

            {/* Footer */}
            <footer className="bg-white mt-12 py-8 border-t border-[#E5E8EB]">
                <div className="container mx-auto px-4 max-w-2xl">
                    <h3 className="text-[#0D0C22] font-semibold text-lg mb-4 text-center">Informações</h3>
                    <div className="flex flex-col items-center space-y-2 mb-6">
                        <a href="#" className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                            <span>Termos de uso</span>
                            <ExternalLink className="w-3 h-3"/>
                        </a>
                        <a href="#" className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                            <span>Política de privacidade</span>
                            <ExternalLink className="w-3 h-3"/>
                        </a>
                    </div>

                    <div className="flex flex-col items-center gap-4 pt-6 border-t border-[#E5E8EB]">
                        <div className="flex items-center gap-2">
                            <span className="text-[#828791] text-sm">Plataforma desenvolvida por</span>
                            <div className="bg-[#FB8C00] px-3 py-1 rounded">
                                <span className="text-white font-bold text-sm">Rifei</span>
                            </div>
                        </div>
                        <button className="flex items-center gap-2 text-[#828791] hover:text-[#0D0C22] text-sm">
                            <ArrowUp className="w-4 h-4"/>
                            <span>Voltar ao topo</span>
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    )
}
