import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartBar,
  faRectangleList,
  faFolderOpen,
} from "@fortawesome/free-regular-svg-icons";

export default function RecruiterLoginInfo() {
  return (
    <section className="flex flex-col items-center text-center lg:items-start lg:text-left lg:w-[35%]">
      <div className="flex items-center justify-center w-full">
        <Image src="/assets/logo-pre-ecologica.svg" alt="Logo pré ECOLógica Consultoria" width={120} height={120} priority className="my-5! h-auto w-28"/>
      </div>
      <p className="text-base text-foreground">Painel do</p>
      <h1 className="mt-2! text-5xl font-medium leading-none text-(--blue-400) sm:text-6xl">recrutador</h1>
      <div className="mt-3 h-1 w-24 rounded-full bg-(--green-200)"/>
      <p className="my-4! text-base leading-5 text-foreground">Gerencie vagas, acompanhe candidatos e tome decisões com mais agilidade e eficiência.</p>
      <div className="mt-8 flex w-full flex-col gap-3">
        <RecruiterFeature icon={<FontAwesomeIcon icon={faChartBar}/>} title="Monitore candidatos em tempo real" description="Acompanhe cada etapa do processo seletivo com atualizações instantâneas."/>
        <RecruiterFeature icon={<FontAwesomeIcon icon={faRectangleList}/>} title="Analise currículos e testes" description="Avalie perfis, testes e competências para encontrar os melhores talentos."/>
        <RecruiterFeature icon={<FontAwesomeIcon icon={faFolderOpen}/>} title="Acompanhe o andamento das vagas" description="Visualize o status das vagas e registre feedbacks de forma organizada."/>
      </div>
      <div className="mt-6! flex items-center gap-3 rounded-xl bg-(--green-10) p-4! text-left text-base leading-5 text-foreground">
        <Image src="/assets/folha.svg" alt="" width={24} height={24}/>
        <p>Seus acessos e dados da sua empresa estão protegidos de acordo com a LGPD.</p>
      </div>
    </section>
  );
}

type RecruiterFeatureProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

function RecruiterFeature({ icon, title, description }: RecruiterFeatureProps) {
  return (
    <div className="flex lg:min-h-16 items-center gap-4 rounded-xl border border-[#d9d9d9] bg-(--white) p-3!">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--green-10) text-(--green-300)">{icon}</span>
      <div>
        <strong className="block text-lg font-semibold text-(--green-300)">{title}</strong>
        <p className="text-base leading-5 text-(--text-secondary)">{description}</p>
      </div>
    </div>
  );
}
