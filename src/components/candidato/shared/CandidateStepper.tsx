"use client";

import Link from "next/link";
import { useDemoSession } from "@/hooks/useDemoSession";

type CandidateStep = "curriculum" | "test" | "interview";

type CandidateStepperProps = {
  currentStep: CandidateStep;
};
const steps = [
  {
    id: "curriculum",
    number: "1",
    title: "Currículo",
    description: "Preencha seus dados e anexe seu currículo",
    href: "/candidato/curriculo",
  },
  {
    id: "test",
    number: "2",
    title: "Avaliação",
    description: "Avaliação técnica online",
    href: "/candidato/teste",
  },
  {
    id: "interview",
    number: "3",
    title: "Entrevista",
    description: "Entrevista com o time",
    href: "/candidato/entrevista",
  },
] as const;

export default function CandidateStepper({
  currentStep,
}: CandidateStepperProps) {
  const session = useDemoSession();
  const isPresentationMode = session?.accessMode === "presentation";
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <nav aria-label="Etapas do processo seletivo" className="mx-auto mt-5! w-full max-w-7xl px-6 sm:px-10 lg:px-0 ">
      <ol className="flex flex-col gap-4 rounded-2xl border border-[#e5e5e5] bg-(--white)/80 px-5! py-4! lg:flex-row lg:items-center lg:justify-between lg:px-8!">
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = step.id === currentStep;
          const stepContent = (
            <>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-semibold ${ isCompleted || isCurrent ? "bg-(--green-300) text-(--white)" : "border border-[#d9d9d9] bg-(--white) text-(--text-secondary)"}`} >
                {isCompleted ? "✓" : step.number}
              </span>
              <div className="min-w-0">
                <strong className={`block text-sm font-semibold ${isCompleted || isCurrent ? "text-(--green-300)" : "text-foreground" }`}>
                  {step.title} {isCompleted && "✓"}
                </strong>
                <p className="mt-1! text-xs text-(--text-secondary)"> {step.description}</p>
              </div>
            </>
          );

          return (
            <li key={step.id} className="flex flex-1 items-center">
              {isPresentationMode ? (
                <Link href={step.href} className="flex items-center gap-4 rounded-xl p-2! transition hover:bg-(--green-10)/25" title="Navegação liberada no modo apresentação">{stepContent} </Link>
              ) : (
                <div className="flex items-center gap-4"> {stepContent} </div>
              )}
              {index < steps.length - 1 && (
                <div className="mx-6 hidden h-px flex-1 border-t border-dashed border-[#d4d4d4] lg:block" />
              )}
            </li>
          );
        })}
      </ol>
      {isPresentationMode && (
        <p className="mt-3! text-right text-xs text-(--text-secondary)"> Modo apresentação: navegação livre com dados fictícios.</p>
      )}
    </nav>
  );
}