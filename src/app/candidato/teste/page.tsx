import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import CandidateFlowLayout from "@/components/candidato/shared/CandidateFlowLayout";
import AssessmentCriteria from "@/components/candidato/teste/AssessmentCriteria";
import TechnicalAssessment from "@/components/candidato/teste/TechnicalAssessment";

export default function CandidateTestPage() {
  return (
    <CandidateFlowLayout currentStep="test">
      <section className="mb-6!">
        <h1 className="text-3xl font-semibold text-(--green-100) sm:text-4xl">
          Avaliação técnica
        </h1>

        <p className="mt-2! text-sm text-(--text-secondary)">
          Nesta etapa, você poderá realizar avaliações de acordo com os
          requisitos da vaga.
        </p>

        <div className="mt-5! flex items-start gap-3 rounded-xl border border-(--green-10) bg-(--white) px-5! py-4! text-sm text-(--blue-400)">
          <FontAwesomeIcon icon={faCircleInfo} className="mt-1" />

          <p>
            Para avançar, o candidato precisa alcançar no mínimo{" "}
            <strong>65% de aprovação</strong>. Abaixo disso, a reprovação é
            automática.
          </p>
        </div>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_310px]">
        <TechnicalAssessment />
        <AssessmentCriteria />
      </div>
    </CandidateFlowLayout>
  );
}