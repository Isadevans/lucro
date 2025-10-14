"use client"
import { Clock, Edit, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, Suspense } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useMutation } from "@tanstack/react-query"
import { getTrackingParams } from "@/lib/utils";

function CheckoutComponent() {
  const router = useRouter()
  const [quantity, setQuantity] = useState(0);
  const [basePrice, setBasePrice] = useState(0);

  useEffect(() => {
    const raffleData = localStorage.getItem("raffleData");
    if (raffleData) {
      const { quantity, totalPrice } = JSON.parse(raffleData);
      setQuantity(quantity);
      setBasePrice(totalPrice);
    }
  }, []);

  const [selectedUpsells, setSelectedUpsells] = useState<number[]>([])
  const [customerData, setCustomerData] = useState({
    name: "",
    email: "",
    phone: "",
    document: "",
  })

  // Estados para o formulário e modo de edição
  const [isEditing, setIsEditing] = useState(false)
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [confirmPhone, setConfirmPhone] = useState("")
  const [email, setEmail] = useState("")
  const [phoneError, setPhoneError] = useState("")
  const [noEmail, setNoEmail] = useState(false)

  const upsells = [
    { id: 1, tickets: 2, price: 7.0 },
    { id: 2, tickets: 4, price: 14.0 },
    { id: 3, tickets: 6, price: 21.0 },
  ]

  // Payment mutation
  const { mutate: submitPayment, isPending: isLoading, error, isSuccess, data } = useMutation({
    mutationFn: async () => {
      const basePriceInCents = Math.round(calculateTotal() * 100);
      const unformattedPhone = phone.replace(/\D/g, ''); // Remove a formatação

      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments`, {
        paymentMethod: "pix",
        customer: {
          name: fullName || "Cliente"
          ,
          email: email || "cliente@exemplo.com", // Opcional, fallback já existe
          document: customerData.document || "00000000000", // Placeholder for document
          phone: unformattedPhone || "11999999999", // Envia o número sem formatação
          country: "BR"
        },
        products: [
          {
            id: "RAFFLE-TICKET-001",
            name: "Bilhete da Rifa",
            quantity: quantity, // Usa a quantidade recebida
            priceInCents: basePriceInCents
          }
        ],
        commission: {
          totalPriceInCents: Number(localStorage.getItem("price")) || basePriceInCents,
          gatewayFeeInCents: 99,
          userCommissionInCents: basePriceInCents - 99,
          currency: "BRL"
        },
        tracking: getTrackingParams()
      });

      return response.data;
    },
    onSuccess: (data) => {
      const unformattedPhone = phone.replace(/\D/g, ''); // Remove a formatação
      // Salva os dados do pagamento no localStorage para usar na próxima página
      const paymentData = {

        pix: data.meta.pix,
        customer: {
          name: fullName,
          email: email,
          phone: unformattedPhone // Salva o número sem formatação
        },
        order: {
          documentId: data.data.documentId,
          createdAt: data.data.createdAt,
          total: calculateTotal()
        }
      };
      localStorage.setItem("paymentData", JSON.stringify(paymentData));

      // Navigate to payment page on success
      router.push("/rifa/1/checkout/payment");
    },
    onError: (error) => {
      console.error("Payment error:", error);
    }
  });

  const formatPhoneNumber = (value: string) => {
    if (!value) return ""
    const numericValue = value.replace(/\D/g, "")
    const len = numericValue.length

    if (len === 0) {
      return ""
    }
    if (len <= 2) {
      return `(${numericValue}`
    }
    if (len <= 7) {
      return `(${numericValue.slice(0, 2)}) ${numericValue.slice(2)}`
    }
    return `(${numericValue.slice(0, 2)}) ${numericValue.slice(
      2,
      7
    )}-${numericValue.slice(7, 11)}`
  }
  useEffect(() => {
    const savedData = localStorage.getItem("userData")
    if (savedData) {
      const userData = JSON.parse(savedData)
      // Se nome ou telefone não existirem, força o modo de edição
      if (!userData.fullName || !userData.phone) {
        setIsEditing(true)
        return
      }

      const formattedPhone = formatPhoneNumber(userData.phone)
      setFullName(userData.fullName)
      setPhone(formattedPhone)
      setConfirmPhone(formattedPhone) // Preenche a confirmação também
      setEmail(userData.email || "") // Garante que email seja uma string

      if (!userData.email) {
        setNoEmail(true)
      }


      // Update customerData state as well
      setCustomerData({
        name: userData.fullName,
        email: userData.email || "",
        phone: userData.phone, // Mantenha o número não formatado aqui
        document: userData.document || "",
      })
    } else {
      // Se não houver dados, começa no modo de edição
      setIsEditing(true)
    }
  }, [])
  const toggleUpsell = (id: number) => {
    setSelectedUpsells((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const calculateTotal = () => {
    const upsellTotal = selectedUpsells.reduce((sum, id) => {
      const upsell = upsells.find((u) => u.id === id)
      return sum + (upsell?.price || 0)
    }, 0)
    return basePrice + upsellTotal
  }
  const handleSaveChanges = () => {
    const unformattedPhone = phone.replace(/\D/g, '')
    const unformattedConfirmPhone = confirmPhone.replace(/\D/g, '')

    if (unformattedPhone !== unformattedConfirmPhone) {
      setPhoneError("Os telefones não coincidem!")
      return
    }

    // Validação para garantir que nome e telefone não estão vazios
    if (!fullName.trim() || !unformattedPhone.trim()) {
      // Idealmente, o botão estaria desabilitado, mas é uma boa prática ter essa checagem.
      return;
    }


    setPhoneError("") // Limpa o erro se os telefones coincidirem
    const userData = {
      fullName,
      phone: unformattedPhone, // Salva o número não formatado
      email: noEmail ? "" : email,
    }

    // Update customerData state too
    setCustomerData({
      ...customerData,
      name: fullName,
      email: noEmail ? "" : email,
      phone: unformattedPhone, // Salva o número não formatado
    })

    localStorage.setItem("userData", JSON.stringify(userData))
    setIsEditing(false) // Volta para a tela de revisão
  }

  const handleFinalizarCompra = () => {
    const unformattedPhone = phone.replace(/\D/g, '');
    const unformattedConfirmPhone = confirmPhone.replace(/\D/g, '');
    if (isEditing) {
      // Se estiver editando, primeiro salva os dados
      handleSaveChanges()
      if (unformattedPhone === unformattedConfirmPhone && fullName && unformattedPhone) {
        submitPayment()
      }
    } else {
      // Se não estiver editando, verifica se os dados obrigatórios existem
      if (fullName && unformattedPhone) {
        submitPayment()
      }
    }
  }
  // Variável para checar se o formulário de edição está inválido
  const isEditFormInvalid = !fullName.trim() || !phone.trim() || !confirmPhone.trim() || phone !== confirmPhone;
  // Variável para checar se os dados principais são válidos para finalizar a compra
  const isCheckoutDataInvalid = !fullName.trim() || !phone.trim();


  const OrderSummary = () => (
    <div className="bg-white rounded-lg p-6 border border-[#EDEDF1]">
      <div className="flex items-center gap-3 mb-6">
        <Image
          src="https://rifei.imgix.net/uploads/images/shjoe31ltdy7dh8s2xl3gh1r.png?auto=format&ixlib=react-9.10.0&w=80"
          alt="Rifa TERA Completo 0 KM ou 140 Mil no PIX"
          priority
          width={80}
          height={80}
          className="object-cover"

        />            <div>
        <h3 className="text-[#0D0C22] font-semibold text-sm leading-tight">
          FIAT TORO @JUNTOSPELOLIPE OU R$100.000,00 NO PIX          </h3>
        <p className="text-[#828791] text-xs mt-1">Quantidade: {quantity}</p>
      </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#EDEDF1]">
        <div className="flex items-start justify-between text-sm">
          <div className="flex items-start gap-2 text-[#828791]">
            <span>Subtotal</span>
          </div>
          <span className="text-[#0D0C22]">R$ {basePrice.toFixed(2)}</span>
        </div>

        <div
          className="flex items-center justify-between font-semibold pt-3 border-t border-[#EDEDF1]">
          <div className="flex items-center gap-2 text-[#0D0C22]">
            <span className="text-lg">$</span>
            <span>Total</span>
          </div>
          <span className="text-[#0D0C22] text-lg">R$ {calculateTotal().toFixed(2)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F8FA]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E8EB]">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-3xl">
          <Link href="/" className="flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="#fb8c00" viewBox="0 0 24 24"><path fill="#ffffff" d="m3.3 5.8l14.3-1.5 1.4 14.3-14.2 1.4z"></path><path d="M24 0v3.71l-.22.01c-.96.05-1.78.73-2.03 1.67-.07.23-.09.67-.05.9.07.48.28.89.61 1.23.4.42.95.66 1.52.68l.17.01v3.78l-.05.01c-.15.03-.48.14-.59.2-.57.29-1 .82-1.17 1.43-.05.19-.06.24-.06.58 0 .35.01.39.06.58.06.24.24.59.37.77.33.43.82.75 1.33.85l.11.02v3.44l-11.97 2.05C5.45 23.05.05 23.97.04 23.98 0 23.98 0 23.5 0 14.06 0 8.6.01 4.14.02 4.14c0 0 5.4-.93 11.99-2.07C18.6.93 23.99 0 24 0zM12.48 6.4c-.49.04-.66.06-4.44.71l-1.46.25v5.63c0 4.49.01 5.62.03 5.62.01-.01.71-.13 1.55-.27l1.53-.26v-2.13c0-2 0-2.12.04-2.13.1-.03.96-.16 1.13-.17.71-.05 1.13.15 1.55.76.08.1.48.79.91 1.53.42.74.78 1.35.79 1.36.01.02 3.28-.53 3.3-.55 0 0-.47-.84-1.55-2.69-.51-.88-.86-1.31-1.3-1.6-.26-.17-.65-.31-.88-.31-.06 0-.03-.02.17-.12 1.11-.59 1.75-1.37 1.97-2.42.05-.23.05-.29.05-.74 0-.53-.02-.71-.14-1.06-.29-.86-.99-1.31-2.18-1.41-.27-.02-.74-.02-1.07 0z"></path><path d="M11.27 8.68c-.07.01-.46.07-.85.14-.39.07-.71.12-.72.12-.01 0-.01.65-.01 1.44v1.43l.06-.01c.03-.01.34-.06.71-.12.95-.17 1.21-.24 1.55-.42.4-.22.64-.53.73-.98.06-.29.05-.75-.03-.98-.11-.33-.28-.5-.61-.59-.14-.04-.62-.06-.83-.03z"></path></svg>
          </Link>
          <div className="flex items-center gap-2 text-[#0D0C22] text-sm">
            <Clock className="w-4 h-4" />
            <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-[72px] container mx-auto px-4 py-8 max-w-4xl">


        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Left Column */}
          <div className="space-y-6 md:col-span-3">
            {/* Personal Data Section - Alterna entre revisão e edição */}
            <div className="bg-white rounded-lg p-6 border border-[#EDEDF1]">
              {isEditing ? (
                // MODO DE EDIÇÃO
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-4">
                    <User className="w-6 h-6 text-[#0D0C22]" />
                    <h3 className="text-[#0D0C22] font-bold text-lg">Dados pessoais</h3>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#828791]">Nome completo *</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500 text-[#0D0C22] placeholder:text-[#828791]"
                      placeholder="Digite seu nome completo"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-[#828791]">Telefone com DDD *</label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(formatPhoneNumber(e.target.value))} // MODIFICADO AQUI
                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500 text-[#0D0C22] placeholder:text-[#828791]"
                        placeholder="(99) 99999-9999"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#828791]">Confirmar telefone *</label>
                      <input
                        type="text"
                        value={confirmPhone}
                        onChange={(e) => {
                          const formattedValue = formatPhoneNumber(e.target.value); // MODIFICADO AQUI
                          setConfirmPhone(formattedValue);
                          if (phone !== formattedValue) { // MODIFICADO AQUI
                            setPhoneError("Os telefones não coincidem!")
                          } else {
                            setPhoneError("")
                          }
                        }}
                        className={`mt-1 block w-full px-3 py-2 bg-white border rounded-md shadow-sm focus:outline-none ${phoneError ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500 caret-blue-500'} text-[#0D0C22] placeholder:text-[#828791]`}
                        placeholder="Confirme o telefone"
                        required
                      />
                      {phoneError && <p className="text-red-500 text-xs mt-1">{phoneError}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#828791]">Endereço de e-mail</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500 text-[#0D0C22] placeholder:text-[#828791] disabled:bg-gray-100"
                      placeholder="Digite seu e-mail"
                      disabled={noEmail}
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      id="no-email"
                      type="checkbox"
                      checked={noEmail}
                      onChange={(e) => {
                        setNoEmail(e.target.checked);
                        if (e.target.checked) {
                          setEmail(""); // Limpa o email se a caixa for marcada
                        }
                      }}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="no-email" className="ml-2 block text-sm text-[#828791]">
                      Não possuo e-mail
                    </label>
                  </div>
                  <Button
                    onClick={handleSaveChanges}
                    disabled={isEditFormInvalid}
                    className="w-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold py-3 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    Continuar
                  </Button>
                </div>
              ) : (
                // MODO DE REVISÃO
                <>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[#828791] text-sm font-semibold">Dados pessoais</h4>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setIsEditing(true)}
                        className="border-[#EDEDF1] text-[#0D0C22] hover:bg-[#F0F0F5] bg-transparent"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Editar
                      </Button>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-[#828791]">Nome:</span>
                        <p className="text-[#0D0C22] font-medium">{fullName}</p>
                      </div>
                      <div>
                        <span className="text-[#828791]">Telefone:</span>
                        <p className="text-[#0D0C22] font-medium">{phone}</p>
                      </div>
                      <div>
                        <span className="text-[#828791]">E-mail:</span>
                        <p className="text-[#0D0C22] font-medium">{email || "Não informado"}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-[#EDEDF1]">
                    <h4 className="text-[#828791] text-sm font-semibold mb-3">Forma de pagamento</h4>
                    <div className="flex items-center px-4 py-2 gap-2">
                      <div className="w-8 h-8  rounded flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#32bcad" viewBox="0 0 24 24"><path d="M18.69 18.34C18.46 18.34 18.23 18.32 18.01 18.28C17.78 18.23 17.56 18.17 17.35 18.08C17.13 17.99 16.93 17.88 16.74 17.75C16.55 17.63 16.37 17.48 16.2 17.32L12.61 13.72C12.54 13.66 12.47 13.61 12.39 13.58C12.31 13.55 12.22 13.53 12.14 13.53C12.05 13.53 11.96 13.55 11.88 13.58C11.8 13.61 11.73 13.66 11.66 13.72L8.05 17.33C7.89 17.49 7.71 17.64 7.52 17.77C7.33 17.89 7.13 18 6.91 18.09C6.7 18.18 6.48 18.25 6.25 18.29C6.03 18.34 5.8 18.36 5.56 18.36L4.86 18.36L9.42 22.91C9.76 23.25 10.16 23.52 10.6 23.7C11.04 23.88 11.51 23.98 11.99 23.98C12.47 23.98 12.94 23.88 13.39 23.7C13.83 23.52 14.23 23.25 14.57 22.91L19.13 18.35L18.69 18.34Z"></path><path d="M5.57 5.63C5.8 5.63 6.03 5.65 6.25 5.69C6.48 5.74 6.7 5.8 6.91 5.89C7.13 5.98 7.33 6.09 7.52 6.22C7.71 6.35 7.89 6.49 8.06 6.66L11.66 10.27C11.73 10.33 11.8 10.38 11.88 10.41C11.96 10.44 12.05 10.46 12.14 10.46C12.22 10.46 12.31 10.44 12.39 10.41C12.47 10.38 12.55 10.33 12.61 10.27L16.2 6.67C16.37 6.51 16.54 6.36 16.74 6.23C16.93 6.1 17.13 5.99 17.35 5.91C17.56 5.82 17.78 5.75 18.01 5.71C18.23 5.66 18.46 5.64 18.69 5.64L19.13 5.64L14.56 1.07C14.22 0.74 13.82 0.47 13.38 0.28C12.94 0.1 12.46 0.01 11.99 0.01C11.51 0.01 11.03 0.1 10.59 0.28C10.15 0.47 9.75 0.74 9.41 1.07L4.86 5.63L5.57 5.63Z"></path><path d="M22.9 9.42L20.14 6.66C20.13 6.66 20.11 6.67 20.1 6.68C20.08 6.68 20.06 6.68 20.05 6.69C20.03 6.69 20.01 6.69 20 6.7C19.98 6.7 19.96 6.7 19.95 6.7L18.69 6.7C18.53 6.7 18.37 6.71 18.21 6.75C18.06 6.78 17.9 6.82 17.75 6.89C17.6 6.95 17.46 7.02 17.33 7.11C17.19 7.2 17.07 7.31 16.95 7.42L13.36 11.01C13.2 11.17 13.01 11.3 12.8 11.39C12.59 11.47 12.36 11.52 12.14 11.52C11.91 11.52 11.69 11.47 11.48 11.39C11.27 11.3 11.08 11.17 10.92 11.01L7.31 7.41C7.19 7.29 7.07 7.19 6.93 7.1C6.8 7.01 6.66 6.93 6.51 6.87C6.36 6.81 6.2 6.76 6.05 6.73C5.89 6.7 5.73 6.68 5.57 6.68L4.03 6.68C4.01 6.68 3.99 6.68 3.98 6.68C3.96 6.68 3.95 6.68 3.93 6.67C3.92 6.67 3.9 6.67 3.88 6.66C3.87 6.66 3.85 6.65 3.84 6.65L1.06 9.42C0.73 9.76 0.46 10.16 0.28 10.6C0.09 11.04 0 11.51 0 11.99C0 12.47 0.09 12.94 0.28 13.39C0.46 13.83 0.73 14.23 1.06 14.57L3.83 17.34C3.85 17.33 3.86 17.33 3.88 17.32C3.89 17.32 3.91 17.31 3.92 17.31C3.94 17.31 3.96 17.31 3.97 17.3C3.99 17.3 4 17.3 4.02 17.3L5.57 17.3C5.73 17.3 5.89 17.28 6.05 17.25C6.2 17.22 6.36 17.17 6.51 17.11C6.66 17.05 6.8 16.97 6.93 16.88C7.07 16.8 7.19 16.69 7.31 16.58L10.92 12.97C11.57 12.32 12.7 12.32 13.36 12.97L16.95 16.57C17.07 16.68 17.19 16.78 17.33 16.87C17.46 16.96 17.6 17.04 17.75 17.1C17.9 17.16 18.06 17.21 18.21 17.24C18.37 17.27 18.53 17.29 18.69 17.29L19.95 17.29C19.96 17.29 19.98 17.29 20 17.29C20.01 17.29 20.03 17.29 20.05 17.3C20.06 17.3 20.08 17.3 20.1 17.31C20.11 17.31 20.13 17.32 20.14 17.33L22.9 14.57C23.24 14.23 23.51 13.83 23.69 13.39C23.88 12.94 23.97 12.47 23.97 11.99C23.97 11.51 23.88 11.04 23.69 10.6C23.51 10.16 23.24 9.76 22.9 9.42"></path></svg>
                      </div>
                      <span className="text-[#0D0C22] font-medium">Pix</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Upsell Offers */}
            {!isEditing && (
              <div className="space-y-4">
                {upsells.map((upsell) => (
                  <div key={upsell.id} className="bg-[#FFFBF5] rounded-lg p-6 border border-[#EDEDF1]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-[#0D0C22] font-bold text-lg">
                          +{upsell.tickets} bilhetes por apenas R$ {upsell.price.toFixed(2)}
                        </h4>
                        <p className="text-[#828791] text-sm mt-1">
                          Oferta exclusiva apenas nesta página. Aumente as suas chances de ganhar!
                        </p>
                      </div>
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedUpsells.includes(upsell.id)}
                        onChange={() => toggleUpsell(upsell.id)}
                        className="w-5 h-5 rounded border-[#EDEDF1] text-[#FB8C00] focus:ring-[#FB8C00]"
                      />
                      <span className="text-[#0D0C22] font-semibold">
                        +{upsell.tickets} bilhetes por apenas R$ {upsell.price.toFixed(2)}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            )}


            {/* Terms and Checkout Button */}
            {!isEditing && (
              <div className="space-y-4">
                <p className="text-[#828791] text-xs text-center">
                  Ao reservar este pedido declaro ter lido e concordado com o{" "}
                  <a href="#" className="text-[#0D0C22] underline">
                    regulamento da campanha
                  </a>
                  , e com os{" "}
                  <a href="#" className="text-[#0D0C22] underline">
                    termos de uso
                  </a>{" "}
                  e a{" "}
                  <a href="#" className="text-[#0D0C22] underline">
                    política de privacidade
                  </a>
                </p>

                <Button
                  onClick={handleFinalizarCompra}
                  disabled={isLoading || isCheckoutDataInvalid}
                  className="w-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-lg py-6 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processando...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                           strokeWidth="2">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                      Finalizar compra
                    </>
                  )}
                </Button>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
                    {error instanceof Error ? error.message : "Ocorreu um erro ao processar o pagamento"}
                  </div>
                )}
                {/* Mobile Order Summary - Visible only on screens smaller than md */}
                <div className="md:hidden mt-6">
                  <OrderSummary />
                </div>


                <div className="flex items-center justify-center gap-2 text-[#828791] text-sm">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                       strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span className="font-semibold">CHECKOUT</span>
                  <span>100% SEGURO</span>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="hidden md:block md:col-span-2 lg:sticky lg:top-24 h-fit">
            <OrderSummary />
          </div>
        </div>
      </main>

      {/* Review Modal can be removed since it's not being used in the new flow */}
    </div>
  )
}

// O hook useSearchParams deve ser usado dentro de um componente filho de <Suspense>
export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <CheckoutComponent />
    </Suspense>
  )
}
