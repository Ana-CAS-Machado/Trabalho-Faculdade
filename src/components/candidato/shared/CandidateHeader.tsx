"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faFileLines, faHeadset, faRightFromBracket,} from "@fortawesome/free-solid-svg-icons";
import { clearDemoSession } from "@/lib/demo-auth";
import { useDemoSession } from "@/hooks/useDemoSession";

export default function CandidateHeader() {
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const session = useDemoSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const candidateName = session?.name ?? "Ana Souza";
  const initials = candidateName
    .split(" ")
    .slice(0, 2)
    .map((name: string) => name.charAt(0))
    .join("");

  function handleLogout() {
    clearDemoSession();
    setIsDropdownOpen(false);
    router.push("/candidato/login");
    router.refresh();
  }

  return (
    <header className="relative z-50! mx-auto flex w-full flex-col gap-6 overflow-visible px-6 pt-5 sm:px-10 lg:flex-row lg:items-center lg:justify-center lg:gap-60 lg:px-12">
      <div className="flex items-center gap-6">
        <Image src="/assets/logo-pre-ecologica.svg" alt="Logo pré ECOLógica Consultoria" width={118} height={118} priority className="h-auto w-20 sm:w-24 lg:w-29.5"/>
        <div className="hidden sm:block">
          <h2 className="text-xl font-semibold text-foreground"> Bem-vindo(a)!</h2>
          <p className="mt-1! text-sm text-(--text-secondary)"> Siga as etapas abaixo para participar do nosso processo seletivo.</p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-4">
        <button type="button" className="hidden items-center gap-3 rounded-xl border border-[#e4e4e4] bg-(--white) px-5! py-3! text-left transition hover:bg-(--green-10)/20 sm:flex">
          <FontAwesomeIcon icon={faHeadset} className="text-xl text-(--green-300)"/>
          <span>
            <strong className="block text-sm font-semibold text-foreground"> Precisa de ajuda?</strong>
            <small className="text-xs text-(--text-secondary)"> Fale com nosso suporte</small>
          </span>
        </button>
        <div ref={dropdownRef} className="relative">
          <button type="button" aria-expanded={isDropdownOpen} aria-haspopup="menu" onClick={() => setIsDropdownOpen((current) => !current)} className="flex items-center gap-3 rounded-xl border border-[#e4e4e4] bg-(--white) px-4! py-3! transition hover:bg-(--green-10)/20">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-(--green-10) text-base font-medium text-(--green-300)">
              {initials}
            </span>
            <span className="hidden text-left sm:block">
              <strong className="block text-sm font-semibold text-foreground">
                {candidateName}
              </strong>
              <small className="text-xs text-(--text-secondary)">
                {session?.accessMode === "presentation" ? "Modo demonstrativo" : "Candidata"}
              </small>
            </span>
            <FontAwesomeIcon icon={faChevronDown} className={`ml-2 text-sm text-(--text-secondary) transition ${ isDropdownOpen ? "rotate-180" : ""}`}/>
          </button>
          {isDropdownOpen && (
            <div role="menu" className="absolute right-0 top-[calc(100%+0.75rem)] z-30! w-64 overflow-hidden rounded-xl border border-[#e4e4e4] bg-(--white) p-2! shadow-[0_18px_38px_rgba(1,1,1,0.14)]">
              <div className="border-b border-[#eeeeee] px-4! py-3!">
                <p className="text-sm font-semibold text-foreground">{candidateName}</p>
                <p className="mt-1! truncate text-xs text-(--text-secondary)">{session?.email ?? "Acesso demonstrativo"}</p>
              </div>
              <button type="button" disabled title="Página será implementada posteriormente" className="mt-2! flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-4! py-3! text-left text-sm text-(--text-secondary) opacity-55">
                <FontAwesomeIcon icon={faFileLines} className="w-4" /> Minha candidatura <span className="ml-auto text-[10px]">Em breve</span>
              </button>
              <button type="button" role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-4! py-3! text-left text-sm font-medium text-(--green-300) transition hover:bg-(--green-10)/30 relative z-10!">
                <FontAwesomeIcon icon={faRightFromBracket} className="w-4" />Sair do sistema
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}