"use client"
import Image from "next/image"
import { Shield, Zap, AlertTriangle, BookOpen } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function HomePage() {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText("RFNX")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="min-h-screen relative overflow-y-auto md:overflow-visible bg-gray-900">
      {/* Desktop Background */}
      <div className="hidden md:block fixed inset-0 w-full h-full z-0">
        <Image
          src="/images/ggbet-desktop.jpg"
          alt="GGBET Background"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
      </div>

      {/* Mobile Background */}
      <div className="md:hidden fixed inset-0 w-full h-full z-0">
        <Image
          src="/images/ggbet-mobile.jpg"
          alt="GGBET Background"
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-end px-4 pb-4 md:pb-8">
        {/* Main Container */}
        <div className="relative w-full max-w-2xl mb-4 md:mb-8 mt-[50vh] md:mt-[50vh] group">
          <div className="absolute -top-12 -left-8 md:-top-12 md:-left-10 z-20 w-28 h-28 md:w-28 md:h-28 -rotate-12 hover:rotate-0 transition-transform duration-300">
            <Image
              src="/images/sugar-rush-logo.png"
              alt="Sugar Rush"
              fill
              className="object-contain drop-shadow-2xl"
              style={{
                filter: "drop-shadow(0 0 20px rgba(249, 115, 22, 0.6))",
              }}
            />
          </div>

          <div
            className="relative backdrop-blur-lg rounded-2xl border-2 p-6 md:p-8 transition-all duration-500 hover:scale-105 overflow-hidden glow-animate"
            style={{
              backgroundColor: "rgba(30, 20, 10, 0.95)",
              borderColor: "rgba(249, 115, 22, 0.6)",
            }}
          >
            {/* Container Background Image */}
            <div className="absolute inset-0 z-0">
              <Image src="/images/ggbet-container-bg.png" alt="Container Background" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/60"></div>
            </div>

            <div className="relative z-10 grid md:grid-cols-2 gap-6">
              {/* Left Side - Bonus Info */}
              <div className="space-y-4 text-center md:text-left">
                <div className="space-y-3">
                  <h1 className="font-montserrat font-black text-3xl md:text-4xl text-white leading-tight md:leading-tight pt-4">
                    <span
                      className="text-white"
                      style={{
                        textShadow: "0 0 20px rgba(255, 255, 255, 0.8), 0 0 40px rgba(255, 255, 255, 0.5)",
                      }}
                    >
                      ZGARNIJ
                    </span>{" "}
                    <span
                      style={{
                        color: "#F97316",
                        textShadow: "0 0 20px rgba(249, 115, 22, 0.8), 0 0 40px rgba(249, 115, 22, 0.5)",
                      }}
                    >
                      BONUS 100FS
                    </span>
                  </h1>
                  <p className="text-lg md:text-xl text-white font-bold -mt-1">NA SUGAR RUSH</p>
                </div>
              </div>

              {/* Right Side - Features and Button */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="px-4 py-3 rounded-lg text-center backdrop-blur-sm border-2 flex items-center justify-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #F97316 0%, #F59E0B 100%)",
                      borderColor: "rgba(255, 255, 255, 0.4)",
                    }}
                  >
                    <Shield className="w-4 h-4 text-white flex-shrink-0" />
                    <p className="text-white text-[10px] md:text-xs font-medium whitespace-nowrap">
                      Bezpieczne płatności
                    </p>
                  </div>
                  <div
                    className="px-4 py-3 rounded-lg text-center backdrop-blur-sm border-2 flex items-center justify-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #F97316 0%, #F59E0B 100%)",
                      borderColor: "rgba(255, 255, 255, 0.4)",
                    }}
                  >
                    <Zap className="w-4 h-4 text-white flex-shrink-0" />
                    <p className="text-white text-[10px] md:text-xs font-medium whitespace-nowrap">Szybkie wypłaty</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={copyToClipboard}
                    className="w-full text-white px-4 py-2 rounded-lg text-center font-bold border-2 border-dashed border-white transition-all duration-200 cursor-pointer hover:scale-105 tracking-wider relative overflow-hidden group bg-transparent"
                    style={{
                      textShadow: "0 0 10px rgba(249,115,22,0.5)",
                    }}
                  >
                    <span className="relative z-10">{copied ? "SKOPIOWANE!" : "RFNX"}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  </button>

                  <a
                    href="https://games-win.com/24317/26797?lp=00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-white px-6 py-2.5 rounded-lg text-center font-extrabold transition-all duration-300 hover:scale-105 text-lg relative overflow-hidden group"
                    style={{
                      background: "linear-gradient(135deg, #F97316 0%, #F59E0B 100%)",
                      boxShadow: "0 0 30px rgba(249, 115, 22, 0.8), 0 4px 15px rgba(0, 0, 0, 0.3)",
                      textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    <span className="relative z-10">ODBIERZ BONUS</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Link
          href="/instructions"
          className="w-full max-w-2xl mb-6 px-6 py-3 rounded-lg font-bold transition-all hover:scale-105 text-center block flex items-center justify-center gap-2"
          style={{
            backgroundColor: "rgba(249, 115, 22, 0.9)",
            boxShadow: "0 0 20px rgba(249, 115, 22, 0.6)",
            color: "#FFFFFF",
          }}
        >
          <BookOpen className="w-5 h-5" />
          Instrukcje Dostępu
        </Link>

        <div
          className="relative z-50 backdrop-blur-sm border-t border-orange-500/50 px-6 py-4 mt-4"
          style={{ backgroundColor: "#F97316" }}
        >
          <div className="max-w-6xl mx-auto flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#FFFFFF" }} />
            <p className="text-sm leading-relaxed" style={{ color: "#FFFFFF" }}>
              Ta strona prezentuje informacje o ekskluzywnych kasynach i zawiera linki afiliacyjne przeznaczone
              wyłącznie dla osób w regionach, gdzie hazard online jest legalny. Użytkownicy są odpowiedzialni za
              zgodność z lokalnymi przepisami. Nie wspieramy nielegalnych form hazardu.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
