"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBookmark, faChartLine, faCircleCheck, faCircleXmark, faFlask, faRotateLeft, faScaleBalanced,} from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import { testQuestions, type AnswerOption,} from "@/data/test-questions";

type Answers = Partial<Record<number, AnswerOption>>;

type TestResult = {
  correctAnswers: number;
  wrongAnswers: number;
  score: number;
  approved: boolean;
};

const RESULT_KEY = "pre-ecologica-demo-test-result";
const minimumScore = 65;

export default function TechnicalAssessment() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [markedForReview, setMarkedForReview] = useState<number[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);
  const currentQuestion = testQuestions[currentQuestionIndex];
  const selectedAnswer = answers[currentQuestion.id];
  const isLastQuestion = currentQuestionIndex === testQuestions.length - 1;

  const progressPercentage = Math.round(
    ((currentQuestionIndex + 1) / testQuestions.length) * 100,
  );

  const answeredQuestions = Object.keys(answers).length;

  const isCurrentMarked = markedForReview.includes(currentQuestion.id);

  const scorePreview = useMemo(() => {
    return Object.entries(answers).reduce((correct, [questionId, answer]) => {
      const question = testQuestions.find(
        (item) => item.id === Number(questionId),
      );

      return question?.correctAnswer === answer ? correct + 1 : correct;
    }, 0);
  }, [answers]);

  function handleSelectAnswer(answer: AnswerOption) {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [currentQuestion.id]: answer,
    }));
  }

  function handlePreviousQuestion() {
    setCurrentQuestionIndex((currentIndex) => Math.max(currentIndex - 1, 0));
  }

  function handleNextQuestion() {
    if (!selectedAnswer) return;

    if (isLastQuestion) {
      finishAssessment();
      return;
    }

    setCurrentQuestionIndex((currentIndex) => currentIndex + 1);
  }

  function toggleReview() {
    setMarkedForReview((currentMarked) => {
      if (currentMarked.includes(currentQuestion.id)) {
        return currentMarked.filter((id) => id !== currentQuestion.id);
      }

      return [...currentMarked, currentQuestion.id];
    });
  }

  function finishAssessment() {
    const correctAnswers = testQuestions.reduce((total, question) => {
      return answers[question.id] === question.correctAnswer
        ? total + 1
        : total;
    }, 0);

    const wrongAnswers = testQuestions.length - correctAnswers;
    const score = Math.round((correctAnswers / testQuestions.length) * 100);
    const approved = score >= minimumScore;

    const finalResult = {
      correctAnswers,
      wrongAnswers,
      score,
      approved,
    };

    setResult(finalResult);
    localStorage.setItem(RESULT_KEY, JSON.stringify(finalResult));
  }

  function restartAssessment() {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setMarkedForReview([]);
    setResult(null);
    localStorage.removeItem(RESULT_KEY);
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <TestCard title="Teste 1 - Conhecimentos técnicos" description="Avaliação inicial relacionada à função." status="Concluído" icon={<FontAwesomeIcon icon={faFlask} />}/>
        <TestCard title="Teste 2 - Normas e legislação" description="Normas, segurança e regulamentações aplicáveis." status="Em andamento" icon={<FontAwesomeIcon icon={faScaleBalanced} />} active/>
      </div>
      <section className="rounded-2xl border border-(--green-10) bg-(--white) p-5! shadow-[0_8px_25px_rgba(1,1,1,0.04)]">
        {!result ? (
          <>
            <div className="flex flex-col gap-4 border-b border-(--green-10) pb-5! sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-base font-semibold"> Teste 2 - Normas, Legislação e Segurança Ambiental </h2>
              <div className="flex flex-1 items-center gap-4 sm:max-w-md">
                <span className="whitespace-nowrap text-xs font-semibold text-(--text-secondary)">
                  Pergunta {currentQuestionIndex + 1} de {testQuestions.length}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-(--green-10)">
                  <div className="h-full rounded-full bg-(--green-300) transition-all duration-300" style={{ width: `${progressPercentage}%` }}/>
                </div>
              </div>
            </div>
            <div className="py-5!">
              <p className="text-base font-semibold leading-6 text-foreground"> {currentQuestion.id}. {currentQuestion.question} </p>
              <div className="mt-5! flex flex-col gap-3">
                {(Object.entries(currentQuestion.options) as [
                  AnswerOption,
                  string,
                ][]).map(([letter, option]) => {
                  const isSelected = selectedAnswer === letter;
                  return (
                    <label key={letter} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4! py-4! transition ${
                        isSelected ? "border-(--green-300) bg-(--green-10)/25" : "border-(--green-10) bg-(--white) hover:border-(--green-200)"}`}>
                      <input type="radio" name={`question-${currentQuestion.id}`} value={letter} checked={isSelected} onChange={() => handleSelectAnswer(letter)} className="mt-1 h-4 w-4 accent-(--green-300)"/>
                      <span className="text-sm leading-6 text-foreground">
                        <strong className="mr-2! uppercase">{letter})</strong>
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-4 border-t border-(--green-10) pt-5! lg:flex-row lg:items-center lg:justify-between">
              <button type="button" onClick={toggleReview} className={`flex h-12 items-center justify-center gap-2 rounded-lg border px-5! text-sm font-semibold transition ${ isCurrentMarked ? "border-(--green-300) bg-(--green-10)/35 text-(--green-300)" : "border-(--green-300) bg-(--white) text-(--green-300)"}`} >
                <FontAwesomeIcon icon={faBookmark} />
                {isCurrentMarked ? "Marcada para revisão" : "Marcar para revisão"}
              </button>

              <div className="flex flex-col gap-3 sm:flex-row">
                {currentQuestionIndex > 0 && (
                  <button type="button" onClick={handlePreviousQuestion} className="flex h-12 items-center justify-center rounded-lg border border-(--green-300) px-6! text-sm font-semibold text-(--green-300)">Voltar</button>
                )}
                <Button type="button" onClick={handleNextQuestion} disabled={!selectedAnswer} className="h-12! sm:min-w-56">
                  {isLastQuestion ? "Finalizar teste" : "Próxima questão"}
                  <FontAwesomeIcon icon={faArrowRight} />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <FinalResult result={result} onRestart={restartAssessment} />
        )}
      </section>

      {!result && (
        <section className="rounded-2xl border border-(--green-10) bg-(--white) p-5!">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <div className="flex-1">
              <h2 className="text-base font-semibold text-(--green-100)"> Visualização da avaliação </h2>
              <p className="mt-2! text-sm leading-6 text-(--text-secondary)">Ao finalizar, o sistema apresenta sua pontuação e informa se a nota mínima de 65% foi atingida. </p>
            </div>
            <div className="grid flex-1 gap-3 sm:grid-cols-3">
              <PreviewCard label="Respondidas" value={`${answeredQuestions}/${testQuestions.length}`} />
              <PreviewCard label="Revisão" value={`${markedForReview.length}`}/>
              <PreviewCard label="Acertos atuais" value={`${scorePreview}`}/>
            </div>
          </div>
        </section>
      )}
    </section>
  );
}

type TestCardProps = {
  title: string;
  description: string;
  status: string;
  icon: React.ReactNode;
  active?: boolean;
};

function TestCard({title, description, status, icon,active = false,}: TestCardProps) {
  return (
    <article className={`flex items-start gap-4 rounded-2xl border bg-(--white) p-5! ${ active ? "border-(--green-200)" : "border-(--green-10)"}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--green-10)/45 text-xl text-(--green-300)">{icon}</span>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-foreground"> {title} </h3>
        <p className="mt-2! text-xs leading-5 text-(--text-secondary)"> {description} </p>
      </div>

      <span
        className={`rounded-full px-3! py-1! text-[11px] font-semibold ${ active ? "bg-(--green-10) text-(--green-300)" : "bg-(--green-10)/45 text-(--green-300)" }`}>{status} </span>
    </article>
  );
}

function PreviewCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-(--green-10) p-4! text-center">
      <strong className="block text-xl font-semibold text-(--green-300)">
        {value}
      </strong>

      <span className="mt-1! block text-xs text-(--text-secondary)">
        {label}
      </span>
    </div>
  );
}

function FinalResult({ result, onRestart,}: { result: TestResult; onRestart: () => void;}) {
  return (
    <div className="flex flex-col items-center px-4! py-8! text-center">
      <FontAwesomeIcon icon={result.approved ? faCircleCheck : faCircleXmark} className={`text-6xl ${ result.approved ? "text-(--green-300)" : "text-(--error)" }`} />

      <h2 className="mt-5! text-3xl font-semibold text-(--green-100)">
        {result.approved ? "Teste aprovado!" : "Teste não aprovado"}
      </h2>

      <p className="mt-3! max-w-xl text-sm leading-6 text-(--text-secondary)">
        {result.approved
          ? "Parabéns! Você alcançou a pontuação mínima necessária e poderá seguir para a etapa de entrevista."
          : "Sua pontuação ficou abaixo do mínimo necessário de 65%. O processo é encerrado nesta etapa."}
      </p>

      <div className="mt-8! grid w-full max-w-2xl gap-4 sm:grid-cols-3">
        <ResultCard icon={<FontAwesomeIcon icon={faCircleCheck} />} label="Acertos" value={`${result.correctAnswers}`}/>
        <ResultCard icon={<FontAwesomeIcon icon={faCircleXmark} />} label="Erros" value={`${result.wrongAnswers}`} error/>
        <ResultCard icon={<FontAwesomeIcon icon={faChartLine} />} label="Pontuação" value={`${result.score}%`} />
      </div>

      <div className="mt-8! w-full max-w-sm">
        <Button type="button" variant="secondary" onClick={onRestart}>
          <FontAwesomeIcon icon={faRotateLeft} /> Reiniciar visualização
        </Button>
      </div>
    </div>
  );
}

function ResultCard({ icon, label, value, error = false,}: { icon: React.ReactNode; label: string; value: string; error?: boolean;}) {
  return (
    <div className="rounded-xl border border-(--green-10) p-5!">
      <span className={`text-2xl ${ error ? "text-(--error)" : "text-(--green-300)" }`} >
        {icon}
      </span>

      <strong className="mt-3! block text-2xl text-(--green-100)">
        {value}
      </strong>

      <span className="mt-1! block text-xs text-(--text-secondary)">
        {label}
      </span>
    </div>
  );
}