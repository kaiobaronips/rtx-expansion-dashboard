"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState("")
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErro("")

    if (!email || !senha) {
      setErro("Preencha e-mail e senha.")
      return
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      router.push("/")
    }, 800)
  }

  return (
    <div className="flex h-full min-h-screen w-full items-center justify-center bg-[#F9F9F9]">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Image
            src="/rtx-logo.png"
            alt="Grupo RTX"
            width={56}
            height={56}
            className="object-contain"
          />
          <div className="text-center">
            <p className="text-lg font-bold text-[#2E2E2E]">Grupo RTX | Expansão</p>
            <p className="text-xs text-[#919191]">Dashboard Operacional</p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-8 shadow-sm">
          <h1 className="mb-6 text-base font-semibold text-[#2E2E2E]">Entrar</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5E5E]">
                E-mail
              </label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#F9F9F9] px-3 py-2.5 text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191] focus:border-[#3780B7] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#5E5E5E]">
                Senha
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#F9F9F9] px-3 py-2.5 text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191] focus:border-[#3780B7] focus:bg-white transition-colors"
              />
            </div>

            {erro && (
              <p className="text-xs text-[#f43f5e]">{erro}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-[8px] bg-[#3780B7] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a5cd4] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-[#919191]">
          Grupo RTX Holding © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}
