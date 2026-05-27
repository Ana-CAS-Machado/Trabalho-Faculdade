"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faCircleCheck, faFileLines,} from "@fortawesome/free-solid-svg-icons";
import { useDemoSession } from "@/hooks/useDemoSession";

export default function InterviewProgressBanner() {
  const session = useDemoSession();
  const testScore = session?.testScore ?? 78;

  return (
    <section className="grid gap-4 rounded-xl border border-(--green-10) bg-(--green-10)/25 p-5! md:grid-cols-[1.15fr_1fr_1fr_0.9fr]">
      <div className="flex items-center gap-4 border-b border-(--green-10) pb-4! md:border-b-0 md:border-r md:pb-0! md:pr-5!">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-(--white) text-2xl text-(--green-300)">
          <FontAwesomeIcon icon={faCircleCheck} />
        </span>
        <strong className="text-sm font-semibold text-(--green-100)">
          Você avançou com sucesso!
        </strong>
      </div>
      <StatusCard icon={<FontAwesomeIcon icon={faFileLines} />} title="Currículo aprovado" description="Etapa 1 concluída"/>
      <StatusCard icon={<FontAwesomeIcon icon={faChartLine} />} title={`Teste técnico: ${testScore}%`}description="Etapa 2 concluída"/>
      <div className="flex flex-col justify-center border-t border-(--green-10) pt-4! md:border-l md:border-t-0 md:pl-5! md:pt-0!">
        <strong className="text-sm font-semibold text-(--green-100)"> Falta pouco!</strong>
        <p className="mt-1! text-xs leading-5 text-(--text-secondary)"> Agende sua entrevista e vamos nos conhecer.</p>
      </div>
    </section>
  );
}

type StatusCardProps = { icon: React.ReactNode; title: string; description: string;};

function StatusCard({ icon, title, description }: StatusCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-(--white)/70 p-4!">
      <span className="text-2xl text-(--green-300)">
        {icon}
      </span>

      <div>
        <strong className="block text-sm font-semibold text-(--green-100)">
          {title}
        </strong>

        <p className="mt-1! text-xs text-(--text-secondary)">
          {description}
        </p>
      </div>
    </div>
  );
}