import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faFlask,
  faGraduationCap,
  faLeaf,
  faScaleBalanced,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

export default function VacancyCompetencies() {
  return (
    <aside className="rounded-2xl border border-[#e4e4e4] bg-(--white)/90 p-6! shadow-[0_8px_25px_rgba(1,1,1,0.04)]">
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-(--green-10)/50 text-xl text-(--green-300)">
          <FontAwesomeIcon icon={faBriefcase} />
        </span>

        <h2 className="text-xl font-semibold text-(--green-100)">
          Competências da vaga
        </h2>
      </div>

      <CompetencyGroup
        icon={<FontAwesomeIcon icon={faGraduationCap} />}
        title="Formação e requisitos"
        items={[
          "Graduação em Química, Engenharia Química ou áreas relacionadas.",
          "Registro no CRQ, quando exigido. (Eliminatória)",
          "Pós-graduação ou especializações são diferenciais.",
        ]}
      />

      <CompetencyGroup
        icon={<FontAwesomeIcon icon={faFlask} />}
        title="Experiência prática"
        items={[
          "Tempo de atuação na área. (Eliminatória)",
          "Experiência com processos químicos específicos.",
          "Participação em projetos, análises laboratoriais ou controle de qualidade.",
          "Conhecimento em normas técnicas e segurança química.",
        ]}
      />

      <CompetencyGroup
        icon={<FontAwesomeIcon icon={faUsers} />}
        title="Habilidades comportamentais"
        items={[
          "Boa comunicação.",
          "Saber orientar equipes.",
          "Elaborar relatórios técnicos claros.",
          "Organização e responsabilidade.",
          "Resolver problemas rapidamente.",
        ]}
      />

      <CompetencyGroup
        icon={<FontAwesomeIcon icon={faScaleBalanced} />}
        title="Normas e legislação"
        items={[
          "Normas da ANVISA.",
          "Normas ISO.",
          "Segurança do trabalho.",
          "Regulamentações ambientais.",
        ]}
      />

      <CompetencyGroup
        icon={<FontAwesomeIcon icon={faBriefcase} />}
        title="Portfólio e resultados"
        items={[
          "Projetos anteriores.",
          "Empresas atendidas.",
          "Resultados obtidos: redução de custos, melhoria de qualidade ou adequação legal.",
        ]}
      />

      <CompetencyGroup
        icon={<FontAwesomeIcon icon={faLeaf} />}
        title="Critério específico da vaga"
        items={[
          "Área ambiental: licenciamento e tratamento de efluentes.",
        ]}
        isLast
      />
    </aside>
  );
}

type CompetencyGroupProps = {
  icon: React.ReactNode;
  title: string;
  items: string[];
  isLast?: boolean;
};

function CompetencyGroup({
  icon,
  title,
  items,
  isLast = false,
}: CompetencyGroupProps) {
  return (
    <section className={`mt-6! flex gap-4 ${!isLast ? "border-b border-[#ececec] pb-6!" : ""}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-(--green-10)/45 text-lg text-(--green-300)">
        {icon}
      </span>
      <div>
        <h3 className="text-sm font-semibold text-foreground">
          {title}
        </h3>
        <ul className="mt-3! list-disc space-y-1 pl-4! text-xs leading-5 text-(--text-secondary)">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}