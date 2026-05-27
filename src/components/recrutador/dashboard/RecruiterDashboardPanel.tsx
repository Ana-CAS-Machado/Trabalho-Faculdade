"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBell,
  faBriefcase,
  faBullseye,
  faCalendarDays,
  faChevronDown,
  faCircleExclamation,
  faCircleXmark,
  faClipboardCheck,
  faFileLines,
  faMagnifyingGlass,
  faRightFromBracket,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import {
  curriculumAnalysis,
  dashboardMetrics,
  nextActions,
  recentCandidates,
  vacancyStages,
  type DashboardMetric,
  type RecentCandidateStatus,
} from "@/data/recruiter-dashboard";
import { clearDemoSession } from "@/lib/demo-auth";
import { useDemoSession } from "@/hooks/useDemoSession";

export default function RecruiterDashboardPanel() {
  const router = useRouter();
  const session = useDemoSession();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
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

  const recruiterName = session?.name ?? "Juliana Martins";
  const initials = recruiterName
    .split(" ")
    .slice(0, 2)
    .map((name) => name.charAt(0))
    .join("");

  const filteredCandidates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return recentCandidates;

    return recentCandidates.filter((candidate) =>
      [
        candidate.name,
        candidate.vacancy,
        candidate.stage,
        candidate.status,
      ].some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [query]);

  function handleLogout() {
    clearDemoSession();
    setIsDropdownOpen(false);
    router.push("/recrutador/login");
    router.refresh();
  }

  return (
    <section className="min-w-0">
      <header className="relative z-50 flex flex-col gap-4 border-b border-(--border) bg-(--white)/75 px-6! py-4! sm:px-8! lg:flex-row lg:items-center lg:justify-between">
        <label className="flex h-12 w-full max-w-lg items-center gap-3 rounded-xl border border-(--border) bg-(--white) px-4!">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="text-(--text-secondary)"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar vagas, candidatos ou testes..."
            className="w-full bg-transparent text-sm text-(--foreground) outline-none placeholder:text-(--text-secondary)"
          />
        </label>

        <div className="flex items-center justify-end gap-5">
          <button
            type="button"
            aria-label="Notificações"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-lg text-(--text-secondary) transition hover:bg-(--green-10)/35"
          >
            <FontAwesomeIcon icon={faBell} />

            <span className="absolute right-1 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-(--green-100) text-[10px] font-semibold text-(--white)">
              3
            </span>
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={isDropdownOpen}
              aria-haspopup="menu"
              onClick={() => setIsDropdownOpen((open) => !open)}
              className="flex items-center gap-3 rounded-xl border border-(--border) bg-(--white) px-4! py-2! transition hover:bg-(--green-10)/20"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-(--green-10) font-medium text-(--green-300)">
                {initials}
              </span>

              <span className="hidden text-left sm:block">
                <strong className="block text-sm text-(--foreground)">
                  {recruiterName}
                </strong>
                <small className="text-xs text-(--text-secondary)">
                  RH
                </small>
              </span>

              <FontAwesomeIcon
                icon={faChevronDown}
                className={`ml-2 text-xs text-(--text-secondary) transition ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div
                role="menu"
                className="absolute right-0 top-[calc(100%+0.75rem)] z-[60] w-64 rounded-xl border border-(--border) bg-(--white) p-2! shadow-[0_18px_38px_rgba(1,1,1,0.14)]"
              >
                <div className="border-b border-(--border) px-4! py-3!">
                  <p className="text-sm font-semibold text-(--foreground)">
                    {recruiterName}
                  </p>
                  <p className="mt-1! truncate text-xs text-(--text-secondary)">
                    {session?.email ?? "rh@pre-ecologica.demo"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2! flex w-full items-center gap-3 rounded-lg px-4! py-3! text-sm font-medium text-(--green-300) transition hover:bg-(--green-10)/30"
                >
                  <FontAwesomeIcon icon={faRightFromBracket} />
                  Sair do sistema
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="px-6! py-7! sm:px-8!">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-(--green-100) sm:text-4xl">
              Dashboard do recrutador
            </h1>

            <p className="mt-2! text-base text-(--text-secondary)">
              Acompanhe os indicadores e o andamento dos seus processos seletivos.
            </p>
          </div>

          <button
            type="button"
            className="flex h-12 items-center gap-4 rounded-xl border border-(--border) bg-(--white) px-5! text-sm text-(--text-secondary)"
          >
            <FontAwesomeIcon
              icon={faCalendarDays}
              className="text-(--green-300)"
            />
            18/05/2026 - 22/05/2026
            <FontAwesomeIcon icon={faChevronDown} />
          </button>
        </div>

        <section className="mt-7! grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {dashboardMetrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </section>

        <section className="mt-6! grid gap-5 xl:grid-cols-[1fr_0.9fr_1.35fr]">
          <CurriculumChart />
          <TestPerformance />
          <VacancyProgress />
        </section>

        <section className="mt-6! grid gap-5 xl:grid-cols-[1.7fr_0.83fr]">
          <RecentCandidatesTable candidates={filteredCandidates} />
          <NextActions />
        </section>
      </div>
    </section>
  );
}

function MetricCard({ metric }: { metric: DashboardMetric }) {
  const toneClasses = {
    green: "bg-(--success-soft) text-(--green-300)",
    red: "bg-(--danger-soft) text-[var(--danger)]",
    blue: "bg-(--info-soft) text-[var(--info)]",
  };

  const comparisonClasses = {
    green: "text-(--green-200)",
    red: "text-[var(--danger)]",
    blue: "text-[var(--info)]",
  };

  const icons = {
    resume: faFileLines,
    target: faBullseye,
    error: faCircleXmark,
    vacancy: faBriefcase,
    test: faClipboardCheck,
  };

  return (
    <article className="rounded-2xl border border-(--border) bg-(--white) p-5! shadow-[0_8px_24px_rgba(1,1,1,0.03)]">
      <div className="flex items-center gap-4">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl ${toneClasses[metric.tone]}`}
        >
          <FontAwesomeIcon icon={icons[metric.icon]} />
        </span>

        <div>
          <p className="text-sm text-(--text-secondary)">{metric.title}</p>
          <strong className="mt-1! block text-3xl font-semibold text-(--green-100)">
            {metric.value}
          </strong>
        </div>
      </div>

      <p className={`mt-4! text-xs ${comparisonClasses[metric.tone]}`}>
        {metric.comparison}
      </p>
    </article>
  );
}

function CurriculumChart() {
  const highestValue = Math.max(...curriculumAnalysis.map((item) => item.value));

  return (
    <article className="rounded-2xl border border-(--border) bg-(--white) p-5!">
      <h2 className="text-lg font-semibold text-(--foreground)">
        Análise de currículos
      </h2>

      <div className="mt-7! flex h-44 items-end justify-around gap-4 border-b border-(--border)">
        {curriculumAnalysis.map((item) => (
          <div
            key={item.label}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <strong className="text-xs text-(--foreground)">
              {item.value}
            </strong>

            <div
              className={`w-full max-w-10 rounded-t-sm ${item.color}`}
              style={{ height: `${(item.value / highestValue) * 100}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-3! grid grid-cols-4 gap-2 text-center">
        {curriculumAnalysis.map((item) => (
          <span
            key={item.label}
            className="text-[11px] text-(--text-secondary)"
          >
            {item.label}
          </span>
        ))}
      </div>

      <p className="mt-6! text-sm text-(--text-secondary)">
        Total de <strong className="text-(--foreground)">166 currículos</strong>
      </p>
    </article>
  );
}

function TestPerformance() {
  return (
    <article className="rounded-2xl border border-(--border) bg-(--white) p-5!">
      <h2 className="text-lg font-semibold text-(--foreground)">
        Desempenho nos testes
      </h2>

      <div className="mt-7! flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
        <div
          className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
          style={{
            background:
              "conic-gradient(var(--green-300) 0 78%, var(--danger) 78% 100%)",
          }}
        >
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-(--white)">
            <span className="text-xs text-(--text-secondary)">Total</span>
            <strong className="text-2xl text-(--foreground)">210</strong>
            <span className="text-xs text-(--text-secondary)">testes</span>
          </div>
        </div>

        <div className="flex flex-col gap-5 text-sm">
          <PerformanceLegend
            label="Acertos"
            value="78% (164)"
            color="bg-(--green-300)"
          />

          <PerformanceLegend
            label="Erros"
            value="22% (46)"
            color="bg-[var(--danger)]"
          />
        </div>
      </div>

      <p className="mt-7! rounded-lg bg-(--green-10)/45 px-4! py-3! text-xs text-(--green-100)">
        Desempenho médio acima da meta mínima de aprovação.
      </p>
    </article>
  );
}

function PerformanceLegend({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className={`mt-1 h-3 w-3 rounded-full ${color}`} />
      <div>
        <p className="text-(--foreground)">{label}</p>
        <strong className="text-(--text-secondary)">{value}</strong>
      </div>
    </div>
  );
}

function VacancyProgress() {
  return (
    <article className="rounded-2xl border border-(--border) bg-(--white) p-5!">
      <h2 className="text-lg font-semibold text-(--foreground)">
        Andamento das vagas
      </h2>

      <div className="mt-6! flex flex-col gap-5">
        {vacancyStages.map((stage) => (
          <div key={stage.label} className="flex items-center gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-(--green-10)/60 text-(--green-300)">
              <FontAwesomeIcon icon={faUsers} />
            </span>

            <div className="flex-1">
              <p className="text-sm text-(--text-secondary)">{stage.label}</p>

              <div className="mt-2! h-1.5 overflow-hidden rounded-full bg-(--border)">
                <div
                  className="h-full rounded-full bg-(--green-300)"
                  style={{ width: `${stage.percentage}%` }}
                />
              </div>
            </div>

            <strong className="w-20 text-sm text-(--foreground)">
              {stage.candidates}
              <small className="ml-1 font-normal text-(--text-secondary)">
                candidatos
              </small>
            </strong>
          </div>
        ))}
      </div>

      <p className="mt-6! text-sm text-(--text-secondary)">
        <strong className="text-(--foreground)">6 vagas</strong> ativas no total
      </p>
    </article>
  );
}

function RecentCandidatesTable({
  candidates,
}: {
  candidates: typeof recentCandidates;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-(--border) bg-(--white)">
      <div className="p-5!">
        <h2 className="text-lg font-semibold text-(--foreground)">
          Candidatos recentes
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[760px] w-full text-left text-xs">
          <thead className="bg-(--ice-white) text-(--text-secondary)">
            <tr>
              <th className="px-5! py-3! font-medium">Nome</th>
              <th className="px-5! py-3! font-medium">Vaga</th>
              <th className="px-5! py-3! font-medium">Etapa</th>
              <th className="px-5! py-3! font-medium">Nota do teste</th>
              <th className="px-5! py-3! font-medium">Status</th>
              <th className="px-5! py-3! font-medium">Última atualização</th>
            </tr>
          </thead>

          <tbody>
            {candidates.length > 0 ? (
              candidates.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="border-t border-(--border)"
                >
                  <td className="px-5! py-3!">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-(--green-10) text-[10px] font-semibold text-(--green-300)">
                        {candidate.initials}
                      </span>
                      <span className="text-(--foreground)">
                        {candidate.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5! py-3! text-(--text-secondary)">
                    {candidate.vacancy}
                  </td>
                  <td className="px-5! py-3! text-(--text-secondary)">
                    {candidate.stage}
                  </td>
                  <td className="px-5! py-3! font-semibold text-(--foreground)">
                    {candidate.score}
                  </td>
                  <td className="px-5! py-3!">
                    <CandidateStatus status={candidate.status} />
                  </td>
                  <td className="px-5! py-3! text-(--text-secondary)">
                    {candidate.updatedAt}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5! py-10! text-center text-sm text-(--text-secondary)"
                >
                  Nenhum candidato encontrado para a busca informada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        className="flex h-14 w-full items-center justify-center gap-3 border-t border-(--border) text-sm font-medium text-(--green-300)"
      >
        Ver todos os candidatos
        <FontAwesomeIcon icon={faArrowRight} />
      </button>
    </article>
  );
}

function CandidateStatus({ status }: { status: RecentCandidateStatus }) {
  const statusClasses: Record<RecentCandidateStatus, string> = {
    "Em análise": "bg-(--success-soft) text-(--green-300)",
    "Aprovado para entrevista": "bg-(--success-soft) text-(--green-300)",
    "Aguardando feedback": "bg-(--warning-soft) text-[var(--warning)]",
    Reprovado: "bg-(--danger-soft) text-[var(--danger)]",
  };

  return (
    <span
      className={`whitespace-nowrap rounded-md px-3! py-2! font-medium ${statusClasses[status]}`}
    >
      {status}
    </span>
  );
}

function NextActions() {
  return (
    <article className="overflow-hidden rounded-2xl border border-(--border) bg-(--white)">
      <div className="p-5!">
        <h2 className="text-lg font-semibold text-(--foreground)">
          Próximas ações
        </h2>

        <div className="mt-4! flex flex-col gap-3">
          {nextActions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="flex items-center gap-3 rounded-xl border border-(--border) p-4! text-left transition hover:bg-(--green-10)/20"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-(--green-10)/60 text-(--green-300)">
                <FontAwesomeIcon icon={faCircleExclamation} />
              </span>

              <span className="min-w-0 flex-1">
                <strong className="block truncate text-sm text-(--foreground)">
                  {action.title}
                </strong>

                <small className="mt-1! block text-xs text-(--text-secondary)">
                  {action.description}
                </small>
              </span>

              <span className="rounded-full bg-(--green-10) px-3! py-2! text-xs font-semibold text-(--green-300)">
                {action.amount}
              </span>

              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-xs text-(--text-secondary)"
              />
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="flex h-14 w-full items-center justify-center gap-3 border-t border-(--border) text-sm font-medium text-(--green-300)"
      >
        Ver todas as ações
        <FontAwesomeIcon icon={faArrowRight} />
      </button>
    </article>
  );
}