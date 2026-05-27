import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faFlask, faGraduationCap, faHeadset, faLeaf, faLock, faScaleBalanced, faShieldHalved,} from "@fortawesome/free-solid-svg-icons";

const criteria = [
  { label: "Formação aplicada", icon: faGraduationCap, },
  { label: "Experiência prática", icon: faCircleCheck, },
  { label: "Processos químicos",icon: faFlask, },
  { label: "Normas técnicas", icon: faScaleBalanced, },
  { label: "Segurança química", icon: faShieldHalved,},
  { label: "ANVISA",icon: faCircleCheck, },
  { label: "ISO", icon: faCircleCheck, },
  { label: "Regulamentações ambientais", icon: faLeaf, },
  { label: "Raciocínio técnico", icon: faCircleCheck, },
];

export default function AssessmentCriteria() {
  return (
    <aside className="flex flex-col gap-4">
      <section className="rounded-2xl border border-(--green-10) bg-(--white) p-6! shadow-[0_8px_25px_rgba(1,1,1,0.04)]">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-(--green-10)/50 text-xl text-(--green-300)">
            <FontAwesomeIcon icon={faCircleCheck} />
          </span>
          <h2 className="text-xl font-semibold text-(--green-100)">Critérios avaliados </h2>
        </div>
        <ul className="mt-6! flex flex-col"> {criteria.map((criterion) => (
            <li key={criterion.label} className="flex items-center gap-4 border-b border-(--green-10) py-3! last:border-b-0" >
              <FontAwesomeIcon icon={criterion.icon} className="w-5 text-(--green-300)"/>
              <span className="text-sm text-foreground"> {criterion.label} </span>
            </li>
          ))}
        </ul>
        <div className="mt-5! flex gap-3 rounded-xl bg-(--green-10)/50 p-4!">
          <FontAwesomeIcon icon={faLeaf} className="mt-1 text-lg text-(--green-300)"/>
          <p className="text-xs leading-5 text-(--text-secondary)"> Os testes são objetivos e de múltipla escolha. Leia cada questão com atenção. </p>
        </div>
      </section>
      <section className="rounded-2xl border border-(--green-10) bg-(--white) p-5!">
        <div className="flex items-start gap-3">
          <FontAwesomeIcon icon={faHeadset} className="mt-1 text-xl text-(--green-300)"/>
          <div>
            <h3 className="text-sm font-semibold text-(--green-100)"> Precisa de ajuda? </h3>
            <p className="mt-1! text-xs leading-5 text-(--text-secondary)"> Estamos aqui para ajudar você durante a realização dos testes. </p>
            <button type="button" className="mt-3! rounded-lg border border-(--green-300) px-4! py-2! text-xs font-semibold text-(--green-300)">
              Falar com o suporte
            </button>
          </div>
        </div>
      </section>
      <section className="flex gap-3 rounded-2xl border border-(--green-10) bg-(--white) p-5!">
        <FontAwesomeIcon icon={faLock} className="mt-1 text-lg text-(--green-300)"/>
        <p className="text-xs leading-5 text-(--text-secondary)">
          <strong className="block text-(--green-100)"> Seus dados estão protegidos </strong>
          Todas as informações são utilizadas apenas para fins de seleção.
        </p>
      </section>
    </aside>
  );
}