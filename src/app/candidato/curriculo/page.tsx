import CandidateFlowLayout from "@/components/candidato/shared/CandidateFlowLayout";
import CurriculumForm from "@/components/candidato/curriculo/CurriculumForm";
import VacancyCompetencies from "@/components/candidato/curriculo/VacancyCompetencies";

export default function CandidateCurriculumPage() {
  return (
    <CandidateFlowLayout currentStep="curriculum">
      <div className="mb-6!">
        <h1 className="text-3xl font-semibold text-(--green-100) sm:text-4xl">
          Currículo e dados iniciais
        </h1>

        <p className="mt-2! text-sm text-(--text-secondary)">
          Anexe seu currículo e preencha as informações solicitadas para
          continuarmos a triagem.
        </p>

        <div className="mt-5! rounded-lg border border-[#dce5ff] bg-[#f3f6ff] px-5! py-4! text-sm text-(--blue-400)">
          <strong>Importante:</strong> o candidato só seguirá se o currículo e
          os dados preenchidos corresponderem ao que a vaga exige e se o
          recrutador aprovar a análise.
        </div>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_390px]">
        <CurriculumForm />
        <VacancyCompetencies />
      </div>
    </CandidateFlowLayout>
  );
}