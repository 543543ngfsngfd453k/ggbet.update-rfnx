"use client"
import { ArrowLeft, Copy, Check } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function InstructionsPage() {
  const [copiedDNS1, setCopiedDNS1] = useState(false)
  const [copiedDNS2, setCopiedDNS2] = useState(false)

  const copyToClipboard = async (text: string, setter: (value: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text)
      setter(true)
      setTimeout(() => setter(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="relative min-h-screen bg-gray-950 text-white py-12 px-4 overflow-hidden">
      <div className="hidden md:block fixed inset-0 z-0">
        <Image
          src="/images/ggbet-desktop.jpg"
          alt="GGBET Background"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="md:hidden fixed inset-0 z-0">
        <Image
          src="/images/ggbet-mobile.jpg"
          alt="GGBET Background"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header - Updated to orange */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span style={{ color: "#F97316" }}>INSTRUKCJE</span> <span className="text-white">DOSTĘPU</span>
          </h1>
          <p className="text-gray-400 text-lg">Jak Obejść Ograniczenia Dostawcy Internetu</p>
        </div>

        {/* Section Title - Updated to orange */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Dwie Metody na <span style={{ color: "#F97316" }}>Ominięcie</span> Ograniczeń
        </h2>

        {/* Methods Grid - Updated all colors to orange theme */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* DNS Method */}
          <div
            className="relative rounded-2xl p-8 border-2"
            style={{
              backgroundColor: "rgba(20, 20, 20, 0.8)",
              borderColor: "rgba(249, 115, 22, 0.3)",
            }}
          >
            <div className="absolute -top-6 left-8">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black"
                style={{
                  backgroundColor: "#F97316",
                  boxShadow: "0 0 20px rgba(249, 115, 22, 0.6)",
                }}
              >
                1
              </div>
            </div>

            <h3 className="text-3xl font-black mb-6 mt-4" style={{ color: "#F97316" }}>
              DNS
            </h3>

            <div className="space-y-4 text-gray-300 leading-relaxed mb-6">
              <p>
                Najprostszym rozwiązaniem w tej sytuacji jest zmiana domyślnych serwerów DNS na inne. Można to zrobić
                bezpośrednio w ustawieniach routera – wtedy każde urządzenie podłączone do sieci automatycznie skorzysta
                z nowego DNS – lub indywidualnie na wybranym urządzeniu.
              </p>
              <p>
                Po takiej zmianie, w zdecydowanej większości przypadków, korzystanie z VPN nie będzie już konieczne.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-bold text-white">Rekomendowane DNS (Cloudflare):</p>
              <div className="space-y-3">
                <div
                  className="flex items-center justify-between p-4 rounded-lg border"
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    borderColor: "rgba(249, 115, 22, 0.2)",
                  }}
                >
                  <code className="text-white font-mono">1.1.1.1</code>
                  <button
                    onClick={() => copyToClipboard("1.1.1.1", setCopiedDNS1)}
                    className="p-2 rounded hover:bg-orange-500/20 transition-colors"
                    style={{ color: "#F97316" }}
                  >
                    {copiedDNS1 ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
                <div
                  className="flex items-center justify-between p-4 rounded-lg border"
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    borderColor: "rgba(249, 115, 22, 0.2)",
                  }}
                >
                  <code className="text-white font-mono">1.0.0.1</code>
                  <button
                    onClick={() => copyToClipboard("1.0.0.1", setCopiedDNS2)}
                    className="p-2 rounded hover:bg-orange-500/20 transition-colors"
                    style={{ color: "#F97316" }}
                  >
                    {copiedDNS2 ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* VPN Method */}
          <div
            className="relative rounded-2xl p-8 border-2"
            style={{
              backgroundColor: "rgba(20, 20, 20, 0.8)",
              borderColor: "rgba(249, 115, 22, 0.3)",
            }}
          >
            <div className="absolute -top-6 left-8">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-black"
                style={{
                  backgroundColor: "#F97316",
                  boxShadow: "0 0 20px rgba(249, 115, 22, 0.6)",
                }}
              >
                2
              </div>
            </div>

            <h3 className="text-3xl font-black mb-6 mt-4" style={{ color: "#F97316" }}>
              VPN
            </h3>

            <div className="space-y-4 text-gray-300 leading-relaxed mb-6">
              <p>
                Jeśli wolisz korzystać z VPN, to wygodny sposób na uzyskanie dostępu i cieszenie się grą w najlepszych
                kasynach online. VPN pozwala zmienić Twoją lokalizację IP, szyfruje połączenia, dzięki czemu możesz
                ominąć blokady regionalne i zwiększyć swoją prywatność w Internecie.
              </p>
              <p>
                Wystarczy zainstalować aplikację wybranego dostawcy, zalogować się, wybrać kraj i połączyć – to
                wszystko. VPN będzie szczególnie przydatny podczas korzystania z usług niedostępnych w Twoim regionie.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-bold text-white">Popularne dostawcy VPN:</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://nordvpn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{
                    backgroundColor: "rgba(249, 115, 22, 0.2)",
                    color: "#F97316",
                    border: "1px solid rgba(249, 115, 22, 0.4)",
                  }}
                >
                  • NordVPN
                </a>
                <a
                  href="https://surfshark.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{
                    backgroundColor: "rgba(249, 115, 22, 0.2)",
                    color: "#F97316",
                    border: "1px solid rgba(249, 115, 22, 0.4)",
                  }}
                >
                  • Surfshark
                </a>
                <a
                  href="https://protonvpn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{
                    backgroundColor: "rgba(249, 115, 22, 0.2)",
                    color: "#F97316",
                    border: "1px solid rgba(249, 115, 22, 0.4)",
                  }}
                >
                  • ProtonVPN
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Important Information - Updated border to orange */}
        <div
          className="rounded-2xl p-8 mb-8 border-2"
          style={{
            backgroundColor: "rgba(20, 20, 20, 0.8)",
            borderColor: "rgba(249, 115, 22, 0.3)",
          }}
        >
          <h3 className="text-2xl font-bold mb-4" style={{ color: "#F97316" }}>
            Ważne Informacje
          </h3>
          <div className="space-y-3 text-gray-300 leading-relaxed">
            <p>
              Ta strona internetowa prezentuje informacje o ekskluzywnych kasynach i zawiera linki afiliacyjne, które są
              przeznaczone wyłącznie dla osób przebywających w regionach, w których hazard online jest dozwolony przez
              prawo.
            </p>
            <p>
              Użytkownicy są odpowiedzialni za zapewnienie, że ich aktywność jest zgodna z lokalnymi przepisami. Nie
              zachęcamy ani nie wspieramy nielegalnych form hazardu.
            </p>
            <p>
              Przed skorzystaniem z jakichkolwiek ofert prezentowanych na tej stronie, zdecydowanie zalecamy sprawdzenie
              legalności hazardu online w Twojej lokalizacji.
            </p>
          </div>
        </div>

        {/* Back Button - Updated to orange */}
        <div className="flex justify-end">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all hover:scale-105"
            style={{
              backgroundColor: "#F97316",
              boxShadow: "0 0 20px rgba(249, 115, 22, 0.6)",
            }}
          >
            <ArrowLeft className="w-5 h-5" />
            POWRÓT
          </Link>
        </div>
      </div>
    </div>
  )
}
