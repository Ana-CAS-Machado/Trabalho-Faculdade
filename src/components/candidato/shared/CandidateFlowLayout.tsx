import type { ReactNode } from "react";
import Footer from "@/components/layout/footer";
import CandidateHeader from "@/components/candidato/shared/CandidateHeader";
import CandidateStepper from "@/components/candidato/shared/CandidateStepper";

type CandidateFlowLayoutProps = {
  currentStep: "curriculum" | "test" | "interview";
  children: ReactNode;
};

export default function CandidateFlowLayout({
  currentStep,
  children,
}: CandidateFlowLayoutProps) {
  return (
    <>
      <CandidateHeader />
      <CandidateStepper currentStep={currentStep} />
      <main className="mx-auto w-full max-w-345 flex-1 px-6 py-8 sm:px-10 lg:px-12">
        {children}
      </main>
      <Footer />
    </>
  );
}