import CandidateFlowLayout from "@/components/candidato/shared/CandidateFlowLayout";
import InterviewProgressBanner from "@/components/candidato/entrevista/InterviewProgressBanner";
import InterviewSchedulingForm from "@/components/candidato/entrevista/InterviewSchedulingForm";
import InterviewSidebar from "@/components/candidato/entrevista/InterviewSidebar";

export default function CandidateInterviewPage() {
  return (
    <CandidateFlowLayout currentStep="interview">
      <section className="mb-6!">
        <h1 className="text-3xl font-semibold text-(--green-100) sm:text-4xl">
          Entrevista e fase final
        </h1>

        <p className="mt-2! text-sm text-(--text-secondary)">
          Parabéns! Você passou pelas etapas anteriores. Agora é hora de
          agendar sua entrevista com o nosso time.
        </p>
      </section>

      <InterviewProgressBanner />

      <div className="mt-5! grid items-start gap-6 xl:grid-cols-[1fr_345px]">
        <InterviewSchedulingForm />
        <InterviewSidebar />
      </div>
    </CandidateFlowLayout>
  );
}