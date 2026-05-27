"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowUp, faFloppyDisk, faLock, faPaperPlane,} from "@fortawesome/free-solid-svg-icons";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function CurriculumForm() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    setFileError("");
    setResumeFile(null);

    if (!file) return;
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const maxSize = 5 * 1024 * 1024;
    if (!allowedTypes.includes(file.type)) {
      setFileError("Envie um arquivo em formato PDF, DOC ou DOCX.");
      return;
    }
    if (file.size > maxSize) {
      setFileError("O arquivo deve possuir no máximo 5 MB.");
      return;
    }
    setResumeFile(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!resumeFile) {
      setFileError("Anexe seu currículo antes de enviar para triagem.");
      return;
    }
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <section className="rounded-xl border border-[#e5e5e5] bg-(--white)/90 p-5!">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-base font-semibold text-foreground">
            Anexar currículo
          </h2>
          <StatusTag>Eliminatória</StatusTag>
        </div>
        <p className="mt-2! text-xs text-(--text-secondary)">
          Anexe seu currículo em PDF, DOC ou DOCX. Máximo: 5 MB.
        </p>
        <label className="mt-4! flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl px-5! py-5! text-center transition hover:bg-(--green-10)/15 sm:flex-row sm:justify-between sm:text-left border-dashed! border-2! border-[green]! bg-(--green-10)/7">
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="sr-only"/>
          <div className="flex items-center justify-center gap-4 w-full">
            <FontAwesomeIcon icon={faCloudArrowUp} className="text-3xl text-(--green-300)"/>
            <span className="text-sm text-(--text-secondary)">
              {resumeFile ? (
                <strong className="text-(--green-300)">
                  {resumeFile.name}
                </strong>
              ) : (
                <>
                  Arraste e solte seu arquivo aqui
                  <br />
                  ou clique para selecionar
                </>
              )}
            </span>
          </div>
          <span className="rounded-full border border-(--green-10) px-4! py-2! text-xs font-semibold text-(--green-300)">
            PDF ou DOC
          </span>
        </label>
        {fileError && (
          <p className="mt-3! rounded-lg bg-(--error-background) px-4! py-3! text-sm text-(--error)">
            {fileError}
          </p>
        )}
      </section>
      <section className="rounded-xl border border-[#e5e5e5] bg-(--white)/90 p-5!">
        <h2 className="mb-4! text-base font-semibold text-foreground">Informações pessoais</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Input label="Nome completo" name="name" placeholder="Digite seu nome completo" required/>
          <Input label="E-mail" type="email" name="email" placeholder="exemplo@dominio.com.br" required/>
          <Input label="Telefone / WhatsApp" type="tel" name="phone" placeholder="(00) 00000-0000" required/>
        </div>
      </section>

      <section className="rounded-xl border border-[#e5e5e5] bg-(--white)/90 p-5!">
        <h2 className="mb-4! text-base font-semibold text-foreground"> Formação e registro </h2>
        <div className="grid gap-4 lg:grid-cols-3">
          <FieldGroup label="Formação acadêmica" eliminatory>
            <select required className={fieldClassName}>
              <option value="">Selecione sua formação</option>
              <option>Química</option>
              <option>Engenharia Química</option>
              <option>Engenharia Ambiental</option>
              <option>Área relacionada</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Área de formação">
            <select required className={fieldClassName}>
              <option value="">Selecione sua área</option>
              <option>Química industrial</option>
              <option>Gestão ambiental</option>
              <option>Tratamento de efluentes</option>
              <option>Controle de qualidade</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Possui registro no CRQ?" eliminatory>
            <div className="flex h-12 items-center gap-5">
              <RadioOption name="crq" label="Sim, possuo" />
              <RadioOption name="crq" label="Não possuo" />
            </div>
          </FieldGroup>
        </div>
        <div className="mt-5! grid gap-4 lg:grid-cols-[0.8fr_1fr_1.5fr]">
          <FieldGroup label="Tempo de atuação na área" eliminatory>
            <select required className={fieldClassName}>
              <option value="">Selecione o tempo</option>
              <option>Sem experiência profissional</option>
              <option>Até 1 ano</option>
              <option>De 1 a 3 anos</option>
              <option>Mais de 3 anos</option>
            </select>
          </FieldGroup>
          <Input label="Experiência com processos químicos específicos" name="chemicalExperience" placeholder="Descreva os processos e tecnologias"/>
          <Input label="Participação em projetos / análises laboratoriais" name="projects" placeholder="Descreva sua participação e resultados"/>
        </div>
        <div className="mt-5! grid gap-4 lg:grid-cols-[1fr_1.55fr]">
          <FieldGroup label="Conhecimento em normas técnicas e segurança química" eliminatory>
            <textarea
              className={`${fieldClassName} h-20 resize-none py-3!`}
              placeholder="Descreva normas e práticas que domina"
            />
          </FieldGroup>
          <FieldGroup label="Habilidades comportamentais">
            <div className="grid gap-2 pt-1! sm:grid-cols-2 lg:grid-cols-3">
              <CheckboxOption label="Resolver problemas rapidamente" />
              <CheckboxOption label="Ter boa comunicação" />
              <CheckboxOption label="Saber orientar equipes" />
              <CheckboxOption label="Elaborar relatórios claros" />
              <CheckboxOption label="Organização" />
              <CheckboxOption label="Responsabilidade" />
            </div>
          </FieldGroup>
        </div>
        <div className="mt-5! grid gap-4 border-t border-[#eeeeee] pt-5! lg:grid-cols-[1fr_1.55fr]">
          <FieldGroup label="Normas e legislação" eliminatory>
            <div className="flex flex-wrap gap-4 pt-2!">
              <CheckboxOption label="ANVISA" />
              <CheckboxOption label="Normas ISO" />
              <CheckboxOption label="Segurança do trabalho" />
              <CheckboxOption label="Regulamentações ambientais" />
            </div>
          </FieldGroup>
          <FieldGroup label="Portfólio e resultados">
            <textarea
              className={`${fieldClassName} h-20 resize-none py-3!`}
              placeholder="Descreva projetos, empresas atendidas e resultados obtidos"
            />
          </FieldGroup>
        </div>
      </section>

      {submitted && (
        <div className="rounded-xl border border-(--green-50) bg-(--green-10)/35 px-5! py-4! text-sm text-(--green-100)">Currículo enviado para triagem com sucesso. O recrutador realizará a análise antes da liberação da próxima etapa.
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="button" variant="secondary" className="sm:max-w-52">
          <FontAwesomeIcon icon={faFloppyDisk} /> Salvar rascunho </Button>
        <Button type="submit" className="sm:max-w-sm"> Enviar para triagem <FontAwesomeIcon icon={faPaperPlane} /></Button>
        <p className="flex items-center gap-2 text-xs text-(--text-secondary)">
          <FontAwesomeIcon icon={faLock} /> Seus dados são utilizados apenas para este processo seletivo.
        </p>
      </div>
    </form>
  );
}

const fieldClassName =
  "h-12 w-full rounded-lg border border-[#d9d9d9] bg-(--white) px-4! text-sm text-foreground outline-none transition placeholder:text-(--text-secondary) focus:border-(--green-200) focus:ring-2 focus:ring-(--green-50)/30";

function StatusTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-(--green-10) px-2! py-1! text-[10px] font-semibold text-(--green-300)">
      {children}
    </span>
  );
}

type FieldGroupProps = {
  label: string;
  eliminatory?: boolean;
  children: React.ReactNode;
};

function FieldGroup({
  label,
  eliminatory = false,
  children,
}: FieldGroupProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground"> {label}
        {eliminatory && <StatusTag>Eliminatória</StatusTag>}
      </span>
      {children}
    </label>
  );
}

function CheckboxOption({ label }: { label: string }) {
  return (
    <label className="flex items-center gap-2 text-xs text-foreground">
      <input type="checkbox" className="h-4 w-4 accent-(--green-300)"/>
      {label}
    </label>
  );
}

function RadioOption({ name, label }: { name: string; label: string }) {
  return (
    <label className="flex items-center gap-2 text-xs text-foreground">
      <input type="radio" name={name} className="h-4 w-4 accent-(--green-300)"/>
      {label}
    </label>
  );
}