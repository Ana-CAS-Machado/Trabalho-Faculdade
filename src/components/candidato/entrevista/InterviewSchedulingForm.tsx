"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faCircleCheck,
  faClock,
  faEnvelopeOpenText,
  faLock,
  faLocationDot,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type InterviewModality = "online" | "presencial";

type CalendarDay = {
  day: string;
  date?: string;
};

const calendarDays: CalendarDay[] = [
  { day: "1" },
  { day: "2", date: "2026-06-02" },
  { day: "3", date: "2026-06-03" },
  { day: "4", date: "2026-06-04" },
  { day: "5", date: "2026-06-05" },
  { day: "6" },
  { day: "7" },
  { day: "8" },
  { day: "9" },
  { day: "10" },
  { day: "11" },
  { day: "12" },
  { day: "13" },
  { day: "14" },
  { day: "15" },
  { day: "16" },
  { day: "17" },
  { day: "18" },
  { day: "19" },
  { day: "20" },
  { day: "21" },
  { day: "22" },
  { day: "23" },
  { day: "24" },
  { day: "25" },
  { day: "26" },
  { day: "27" },
  { day: "28" },
  { day: "29" },
  { day: "30" },
];

const availableDates = {
  "2026-06-02": "Terça-feira, 2 de junho",
  "2026-06-03": "Quarta-feira, 3 de junho",
  "2026-06-04": "Quinta-feira, 4 de junho",
  "2026-06-05": "Sexta-feira, 5 de junho",
};

const availableTimes = [
  "09:00",
  "10:00",
  "11:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

export default function InterviewSchedulingForm() {
  const [modality, setModality] = useState<InterviewModality>("online");
  const [selectedDate, setSelectedDate] = useState("2026-06-02");
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const interviewRequest = {
      modality,
      date: selectedDate,
      time: selectedTime,
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      observations: String(formData.get("observations") ?? ""),
      status: "solicitada",
    };

    localStorage.setItem(
      "pre-ecologica-demo-interview",
      JSON.stringify(interviewRequest),
    );

    setSubmitted(true);
  }

  return (
    <section className="flex flex-col gap-4">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-(--green-10) bg-(--white) p-5! shadow-[0_8px_25px_rgba(1,1,1,0.04)]"
      >
        <h2 className="text-xl font-semibold text-(--foreground)">
          Agende sua entrevista
        </h2>

        <div className="mt-6! grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-7 xl:border-r xl:border-(--green-10) xl:pr-7!">
            <section>
              <SectionTitle
                number="1"
                title="Modalidade da entrevista"
                description="Escolha como você prefere realizar sua entrevista."
              />

              <div className="mt-4! grid gap-4 sm:grid-cols-2">
                <ModalityButton
                  active={modality === "online"}
                  icon={<FontAwesomeIcon icon={faVideo} />}
                  title="On-line"
                  description="Via videoconferência"
                  onClick={() => setModality("online")}
                />

                <ModalityButton
                  active={modality === "presencial"}
                  icon={<FontAwesomeIcon icon={faLocationDot} />}
                  title="Presencial"
                  description="Na sede da empresa"
                  onClick={() => setModality("presencial")}
                />
              </div>
            </section>

            <section>
              <SectionTitle
                number="2"
                title="Escolha uma data e horário disponíveis"
                description="Veja as opções que temos para você."
              />

              <div className="mt-4! grid gap-6 md:grid-cols-[240px_1fr]">
                <div className="rounded-xl border border-(--green-10) p-4!">
                  <div className="mb-4! text-center text-sm font-semibold text-(--foreground)">
                    Junho 2026
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-(--text-secondary)">
                    {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map(
                      (weekDay) => (
                        <span key={weekDay} className="pb-2! font-semibold">
                          {weekDay}
                        </span>
                      ),
                    )}

                    {calendarDays.map((calendarDay) => {
                      const isAvailable = Boolean(calendarDay.date);
                      const isSelected = calendarDay.date === selectedDate;

                      return (
                        <button
                          key={calendarDay.day}
                          type="button"
                          disabled={!isAvailable}
                          onClick={() =>
                            calendarDay.date &&
                            setSelectedDate(calendarDay.date)
                          }
                          className={`flex h-8 items-center justify-center rounded-lg transition ${
                            isSelected
                              ? "bg-(--green-300) font-semibold text-(--white)"
                              : isAvailable
                                ? "bg-(--green-10)/55 text-(--green-300) hover:bg-(--green-10)"
                                : "cursor-default text-(--text-secondary)"
                          }`}
                        >
                          {calendarDay.day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-(--foreground)"> { availableDates[ selectedDate as keyof typeof availableDates ] }</h3>
                  <p className="mt-2! text-xs text-(--text-secondary)">
                    Selecione um horário disponível:
                  </p>
                  <div className="mt-4! grid grid-cols-3 gap-3">
                    {availableTimes.map((time) => {
                      const isSelected = time === selectedTime;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`h-11 rounded-lg border text-sm font-medium transition ${
                            isSelected
                              ? "border-(--green-300) bg-(--green-300) text-(--white)"
                              : "border-(--green-10) bg-(--white) text-(--foreground) hover:border-(--green-200)"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-5! flex items-center gap-2 text-xs text-(--text-secondary)">
                    <FontAwesomeIcon icon={faClock} />
                    Duração estimada: 50 minutos
                  </p>
                </div>
              </div>
            </section>
          </div>

          <section>
            <SectionTitle number="3" title="Seus dados para contato" description="Confirme como podemos falar com você."/>
            <div className="mt-5! flex flex-col gap-5">
              <Input label="Melhor e-mail para contato *" type="email" name="email" defaultValue="apresentacao@pre-ecologica.example" required/>
              <Input label="Telefone / WhatsApp *" type="tel" name="phone" defaultValue="(11) 98765-4321" required/>
              <label className="flex flex-col gap-2">
                <span className="text-base text-(--foreground)">
                  Observações <small className="text-(--text-secondary)">(opcional)</small>
                </span>
                <textarea name="observations" placeholder="Alguma informação que deseja compartilhar?" className="h-28 resize-none rounded-lg border border-[#d9d9d9] bg-(--white) px-4! py-3! text-sm text-(--foreground) outline-none transition placeholder:text-(--text-secondary) focus:border-(--green-200) focus:ring-2 focus:ring-(--green-50)/30"/>
              </label>

              <p className="text-xs leading-5 text-(--text-secondary)">
                Ex.: disponibilidade em outros horários ou necessidades
                especiais.
              </p>
            </div>
          </section>
        </div>
      </form>

      {submitted ? (
        <div className="flex items-start gap-4 rounded-2xl border border-(--green-50) bg-(--green-10)/35 p-5!">
          <FontAwesomeIcon icon={faCircleCheck} className="mt-1 text-2xl text-(--green-300)"
          />
          <div>
            <h2 className="text-base font-semibold text-(--green-100)">
              Solicitação enviada com sucesso!
            </h2>
            <p className="mt-2! text-sm leading-6 text-(--text-secondary)">
              Sua entrevista foi solicitada para{" "}
              <strong>
                {availableDates[selectedDate as keyof typeof availableDates]},
                às {selectedTime}
              </strong>
              , na modalidade{" "}
              <strong>
                {modality === "online" ? "on-line" : "presencial"}
              </strong>
              . O recrutador enviará a confirmação pelos contatos informados.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex items-center gap-4 rounded-2xl border border-(--green-10) bg-(--white) p-5!">
            <FontAwesomeIcon icon={faEnvelopeOpenText} className="text-3xl text-(--green-300)"/>
            <div>
              <h2 className="text-sm font-semibold text-(--green-100)"> Pronto para solicitar? </h2>
              <p className="mt-1! text-xs leading-5 text-(--text-secondary)"> Sua solicitação será enviada ao nosso time para confirmação.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-(--green-10) bg-(--white) p-5!">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/candidato/teste" className="flex h-14 flex-1 items-center justify-center rounded-full border border-(--green-300) bg-(--white) px-8! text-lg font-semibold text-(--green-300) transition hover:-translate-y-0.5 hover:bg-(--green-10)/40">
                Voltar
              </Link>
              <Button type="submit" form="interview-form" className="flex-1">
                Solicitar agendamento
                <FontAwesomeIcon icon={faCalendarDays} />
              </Button>
            </div>
            <p className="mt-4! flex items-center justify-center gap-2 text-xs text-(--text-secondary)">
              <FontAwesomeIcon icon={faLock} />
              Seus dados são usados apenas para este processo seletivo.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

type SectionTitleProps = { number: string; title: string; description: string;};
function SectionTitle({number, title, description,}: SectionTitleProps) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-(--green-300) text-sm font-semibold text-(--green-300)">
        {number}
      </span>
      <div>
        <h3 className="text-sm font-semibold text-foreground"> {title} </h3>
        <p className="mt-1! text-xs text-(--text-secondary)"> {description} </p>
      </div>
    </div>
  );
}

type ModalityButtonProps = { active: boolean; icon: React.ReactNode; title: string; description: string; onClick: () => void;};
function ModalityButton({ active, icon, title, description, onClick,}: ModalityButtonProps) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`flex items-center gap-4 rounded-xl border p-4! text-left transition ${ active ? "border-(--green-300) bg-(--green-10)/18" : "border-(--green-10) bg-(--white) hover:border-(--green-200)"}`}>
      <span className="text-xl text-(--green-300)">
        {icon}
      </span>
      <span>
        <strong className="block text-sm font-semibold text-foreground">
          {title}
        </strong>
        <small className="mt-1! block text-xs text-(--text-secondary)">
          {description}
        </small>
      </span>
    </button>
  );
}