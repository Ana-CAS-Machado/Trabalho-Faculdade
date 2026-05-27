import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faChartLine,
  faChevronRight,
  faClipboardCheck,
  faGear,
  faHouse,
  faLeaf,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

const navigationItems = [
  { label: "Dashboard", icon: faHouse, active: true },
  { label: "Vagas", icon: faBriefcase, active: false },
  { label: "Candidatos", icon: faUsers, active: false },
  { label: "Testes", icon: faClipboardCheck, active: false },
  { label: "Relatórios", icon: faChartLine, active: false },
  { label: "Configurações", icon: faGear, active: false },
];

export default function RecruiterSidebar() {
  return (
    <aside className="border-b border-(--border) bg-(--white)/80 p-5! xl:sticky xl:top-0 xl:flex xl:h-screen xl:flex-col xl:border-b-0 xl:border-r xl:p-6!">
      <div className="flex items-center justify-between xl:justify-center">
        <Image
          src="/assets/logo-pre-ecologica.svg"
          alt="Logo pré ECOLógica Consultoria"
          width={150}
          height={150}
          priority
          className="h-auto w-24 xl:w-36"
        />

        <span className="rounded-full bg-(--green-10) px-3! py-2! text-xs font-semibold text-(--green-300) xl:hidden">
          Área do RH
        </span>
      </div>

      <nav
        aria-label="Menu do recrutador"
        className="mt-6! flex gap-2 overflow-x-auto pb-2! xl:mt-10! xl:flex-col xl:overflow-visible"
      >
        {navigationItems.map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={!item.active}
            className={`flex shrink-0 items-center gap-4 rounded-xl px-5! py-4! text-left text-base transition xl:w-full ${
              item.active
                ? "bg-(--green-10)/60 font-semibold text-(--green-100)"
                : "cursor-default text-(--text-secondary)"
            }`}
          >
            <FontAwesomeIcon
              icon={item.icon}
              className={`w-5 text-xl ${
                item.active ? "text-(--green-300)" : ""
              }`}
            />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto hidden xl:block">
        <button
          type="button"
          className="flex w-full items-center gap-4 rounded-xl border border-(--green-50) p-5! text-left transition hover:bg-(--green-10)/25"
        >
          <FontAwesomeIcon
            icon={faLeaf}
            className="text-2xl text-(--green-300)"
          />

          <span className="flex-1">
            <strong className="block text-sm text-(--green-100)">
              Dúvidas ou sugestões?
            </strong>

            <small className="mt-1! block text-xs text-(--text-secondary)">
              Fale com nosso suporte
            </small>
          </span>

          <FontAwesomeIcon
            icon={faChevronRight}
            className="text-(--green-300)"
          />
        </button>

        <div className="mt-10! border-t border-(--border) pt-8!">
          <p className="flex items-start gap-3 text-sm leading-6 text-(--text-secondary)">
            <FontAwesomeIcon
              icon={faLeaf}
              className="mt-1 text-xl text-(--green-50)"
            />
            Cuidando do hoje,
            <br />
            construindo o amanhã.
          </p>
        </div>
      </div>
    </aside>
  );
}