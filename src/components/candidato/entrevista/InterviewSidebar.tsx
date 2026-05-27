import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faEnvelope,
  faFileLines,
  faFlask,
  faLeaf,
  faPhone,
  faScaleBalanced,
  faShieldHalved,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

export default function InterviewSidebar() {
  return (
    <aside className="flex flex-col gap-4">
      <section className="rounded-2xl border border-(--green-10) bg-(--white) p-6! shadow-[0_8px_25px_rgba(1,1,1,0.04)]">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-(--green-10)/50 text-xl text-(--green-300)">
            <FontAwesomeIcon icon={faBriefcase} />
          </span>

          <div>
            <h2 className="text-xl font-semibold text-(--green-100)">
              Resumo da vaga
            </h2>

            <p className="mt-1! text-xs text-(--text-secondary)">
              Consultor Químico / Ambiental
            </p>
          </div>
        </div>

        <h3 className="mt-6! text-sm font-semibold text-(--foreground)">
          Principais competências
        </h3>

        <CompetencyItem
          icon={<FontAwesomeIcon icon={faScaleBalanced} />}
          title="Conhecimento em normas técnicas"
          description="ABNT, ISO, ANVISA e legislações ambientais."
        />

        <CompetencyItem
          icon={<FontAwesomeIcon icon={faFlask} />}
          title="Análises e ensaios laboratoriais"
          description="Coleta de amostras, metodologias analíticas e interpretação de resultados."
        />

        <CompetencyItem
          icon={<FontAwesomeIcon icon={faLeaf} />}
          title="Gestão ambiental e sustentabilidade"
          description="Avaliação de impactos e práticas ambientais."
        />

        <CompetencyItem
          icon={<FontAwesomeIcon icon={faFileLines} />}
          title="Habilidade com relatórios e laudos"
          description="Elaboração de documentos técnicos claros."
        />

        <CompetencyItem
          icon={<FontAwesomeIcon icon={faUsers} />}
          title="Comunicação e trabalho em equipe"
          description="Interação com clientes e equipes multidisciplinares."
          isLast
        />

        <button
          type="button"
          className="mt-6! flex h-12 w-full items-center justify-center rounded-lg border border-(--green-10) text-sm font-semibold text-(--green-300) transition hover:bg-(--green-10)/25"
        >
          Ver descrição completa da vaga →
        </button>
      </section>

      <section className="rounded-2xl border border-(--green-10) bg-(--white) p-6!">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-(--green-10)/50 text-xl text-(--green-300)">
            <FontAwesomeIcon icon={faUsers} />
          </span>

          <h2 className="text-lg font-semibold text-(--green-100)">
            Contato do recrutador
          </h2>
        </div>

        <div className="mt-5! flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-(--green-10) text-sm font-semibold text-(--green-300)">
            JM
          </span>

          <div>
            <strong className="block text-sm text-(--foreground)">
              Juliana Martins
            </strong>

            <small className="text-xs text-(--text-secondary)">
              Contato demonstrativo
            </small>
          </div>
        </div>

        <div className="mt-5! flex flex-col gap-3 text-xs text-(--text-secondary)">
          <p className="flex items-center gap-3">
            <FontAwesomeIcon icon={faEnvelope} className="text-(--green-300)" />
            juliana.martins@pre-ecologica.example
          </p>

          <p className="flex items-center gap-3">
            <FontAwesomeIcon icon={faPhone} className="text-(--green-300)" />
            (11) 99876-5432
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-(--green-50) bg-(--green-10)/35 p-5!">
        <div className="flex items-start gap-4">
          <FontAwesomeIcon
            icon={faShieldHalved}
            className="mt-1 text-2xl text-(--green-300)"
          />

          <div>
            <h2 className="text-sm font-semibold text-(--green-100)">
              Nosso time irá confirmar seu agendamento
            </h2>

            <p className="mt-2! text-xs leading-5 text-(--text-secondary)">
              Você receberá um e-mail ou WhatsApp com os detalhes da entrevista.
            </p>

            <p className="mt-4! text-xs leading-5 text-(--text-secondary)">
              <strong>On-line:</strong> link da reunião enviado após a
              confirmação.
              <br />
              <strong>Presencial:</strong> endereço informado na confirmação.
            </p>
          </div>
        </div>
      </section>
    </aside>
  );
}

type CompetencyItemProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  isLast?: boolean;
};

function CompetencyItem({
  icon,
  title,
  description,
  isLast = false,
}: CompetencyItemProps) {
  return (
    <div
      className={`mt-4! flex gap-4 pb-4! ${
        isLast ? "" : "border-b border-(--green-10)"
      }`}
    >
      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--green-10)/45 text-(--green-300)">
        {icon}
      </span>

      <div>
        <strong className="block text-xs font-semibold text-(--foreground)">
          {title}
        </strong>

        <p className="mt-1! text-xs leading-5 text-(--text-secondary)">
          {description}
        </p>
      </div>
    </div>
  );
}