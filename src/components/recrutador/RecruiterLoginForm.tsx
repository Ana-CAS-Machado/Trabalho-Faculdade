"use client";

import Link from "next/link";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { authenticateDemoUser, saveDemoSession } from "@/lib/demo-auth";

export default function RecruiterLoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const user = authenticateDemoUser(email, password, "recruiter");
    if (!user) {
      setLoginError("E-mail ou senha inválidos para o acesso demonstrativo.");
      return;
    }
    setLoginError("");
    saveDemoSession(user);
    router.push(user.destination);
  }

  return (
    <section className="w-full rounded-4xl bg-(--white) p-8! shadow-[0_22px_55px_rgba(1,1,1,0.16)] sm:p-10">
      <h2 className="text-4xl font-normal text-(--green-100) sm:text-5xl"> Entrar como recrutador</h2>
      <p className="mt-3 text-sm text-foreground mb-4!"> Acesse o painel para gerenciar vagas e candidatos. </p>
      <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
        <label className="flex flex-col gap-2">
          <span className="text-base text-[#010101]">E-mail corporativo</span>
          <input type="email" name="email" placeholder="seu.nome@empresa.com.br" autoComplete="email" required onChange={() => setLoginError("")} className="h-12 rounded-lg border border-[#d9d9d9] bg-white px-4 text-sm text-[#010101] outline-none transition placeholder:text-[#9a9a9a] focus:border-[#67912F] focus:ring-4 focus:ring-[#A9BE71]/20"/></label>
        <label className="flex flex-col gap-2">
          <span className="text-base text-[#010101]">Senha</span>
          <div className="relative">
            <input type={showPassword ? "text" : "password"} name="password" placeholder="Digite sua senha" autoComplete="current-password" required onChange={() => setLoginError("")} className="h-12 w-full rounded-lg border border-[#d9d9d9] bg-white px-4 pr-12 text-sm text-[#010101] outline-none transition placeholder:text-[#9a9a9a] focus:border-[#67912F] focus:ring-4 focus:ring-[#A9BE71]/20"/>

            <button type="button" aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"} onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#9a9a9a] transition hover:text-[#575757]">
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                  <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </label>
        {loginError && (
          <p role="alert" className="rounded-lg border border-(--error) bg-(--error-background) px-4! py-3! text-sm text-(--error)">
            {loginError}
          </p>
        )}
        <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-foreground">
            <input type="checkbox" className="h-4 w-4 accent-(--green-300)"/> Lembrar de mim
          </label>
          <Link href="#" className="font-medium text-(--links) hover:underline">
            Esqueci minha senha
          </Link>
        </div>
        <div className="my-4! flex flex-col gap-4">
          <Button type="submit">
            Entrar no painel <span className="ml-3">→</span>
          </Button>
          <Link href="/candidato/login">
            <Button type="button" variant="secondary" className="w-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1" >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Acessar área do candidato
            </Button>
          </Link>
        </div>
      </form>
      <div className="flex flex-col items-center gap-4 border-t-2 border-[#d9d9d9] pt-5">
        <div className="text-center text-sm text-foreground">
          <span>ou</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-foreground">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f0f0f0]">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <p> <strong>Precisa de acesso?</strong> <br /> Solicite o credenciamento da sua empresa a um de nossosconsultores.
            <Link href="#" className="ml-1 font-medium text-(--links) hover:underline" >
              Solicitar credenciamento →
            </Link>
          </p>
        </div>
        <div className="mt-2 flex items-center justify-center gap-3 text-xs leading-5 text-foreground">
          <Image src="/assets/shield.svg" alt="Escudo de segurança" width={48} height={48} className="h-10 w-10 shrink-0"/>
          <p> Seus dados estão protegidos. As informações fornecidas serão utilizadas apenas para fins de acesso ao painel e estão em conformidade com a LGPD.</p>
        </div>
      </div>
    </section>
  );
}