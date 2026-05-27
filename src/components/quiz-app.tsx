"use client";

import {
  ArrowRight,
  CheckCircle2,
  CheckSquare2,
  Circle,
  Download,
  Menu,
  RotateCcw,
  Sparkles,
  Square,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { quizSections, type QuizQuestion } from "@/data/quiz";

type SubmittedAnswer = {
  selectedIndices: number[];
  submitted: boolean;
};
type AnswerMap = Record<string, SubmittedAnswer>;
type PracticeSets = Record<string, string[]>;

const practiceQuestionCount = 30;

export function QuizApp() {
  const [sectionIndex, setSectionIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [practiceSets, setPracticeSets] = useState<PracticeSets>(() =>
    createPracticeSets(0),
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const section = quizSections[sectionIndex];
  const activeQuestionIds =
    practiceSets[section.id] ??
    section.questions.slice(0, practiceQuestionCount).map((item) => item.id);
  const activeQuestions = activeQuestionIds
    .map((id) => section.questions.find((item) => item.id === id))
    .filter((item) => item !== undefined);
  const question = activeQuestions[questionIndex] ?? activeQuestions[0];
  const currentAnswer = answers[question.id];
  const selectedAnswers = currentAnswer?.selectedIndices ?? [];
  const answered = currentAnswer?.submitted ?? false;
  const isMultiAnswer = question.answerIndices.length > 1;
  const isCorrect = isAnswerCorrect(question.answerIndices, currentAnswer);

  const score = activeQuestions.filter(
    (item) => isAnswerCorrect(item.answerIndices, answers[item.id]),
  ).length;
  const answeredCount = activeQuestions.filter(
    (item) => answers[item.id]?.submitted,
  ).length;
  const progress = Math.round((answeredCount / activeQuestions.length) * 100);

  function chooseAnswer(choiceIndex: number) {
    if (answered) {
      return;
    }

    if (!isMultiAnswer) {
      setAnswers((current) => ({
        ...current,
        [question.id]: {
          selectedIndices: [choiceIndex],
          submitted: true,
        },
      }));
      return;
    }

    setAnswers((current) => ({
      ...current,
      [question.id]: {
        selectedIndices: toggleSelectedIndex(selectedAnswers, choiceIndex),
        submitted: false,
      },
    }));
  }

  function submitAnswer() {
    if (answered || selectedAnswers.length === 0) {
      return;
    }

    setAnswers((current) => ({
      ...current,
      [question.id]: {
        selectedIndices: selectedAnswers,
        submitted: true,
      },
    }));
  }

  function goToSection(nextSectionIndex: number) {
    setSectionIndex(nextSectionIndex);
    setQuestionIndex(0);
    setMenuOpen(false);
  }

  function goNext() {
    const nextQuestionIndex = questionIndex + 1;

    if (nextQuestionIndex < activeQuestions.length) {
      setQuestionIndex(nextQuestionIndex);
      return;
    }
  }

  function resetQuiz() {
    setAnswers({});
    setPracticeSets(createPracticeSets(Date.now()));
    setSectionIndex(0);
    setQuestionIndex(0);
    setMenuOpen(false);
  }

  const complete = answeredCount === activeQuestions.length;

  return (
    <main className="min-h-screen bg-[#f6f3eb] text-[#1f2428]">
      <header className="sticky top-0 z-30 border-b border-[#ded7c8] bg-[#fbfaf6]/95 backdrop-blur">
        <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-md bg-[#25312b] text-white">
              <Sparkles size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold text-[#202721]">
                React and Next.js Quiz
              </h1>
              <p className="truncate text-sm text-[#6c7068]">{section.title}</p>
            </div>
          </div>
          <button
            className="inline-flex size-10 items-center justify-center rounded-md border border-[#d6cfbf] bg-white text-[#25312b] transition hover:border-[#25312b] hover:bg-[#f3efe4] lg:hidden"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open quiz menu"
            title="Open quiz menu"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[340px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <QuizMenu
              answeredCount={answeredCount}
              activeQuestionTotal={activeQuestions.length}
              progress={progress}
              score={score}
            sectionIndex={sectionIndex}
            onReset={resetQuiz}
            onSelectSection={goToSection}
          />
        </aside>

        {menuOpen ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <button
              className="absolute inset-0 bg-black/35"
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close quiz menu"
            />
            <aside className="absolute inset-y-0 left-0 w-[min(88vw,360px)] overflow-y-auto border-r border-[#ded7c8] bg-[#fbfaf6] p-4 shadow-2xl">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#667064]">
                  Quiz menu
                </p>
                <button
                  className="inline-flex size-10 items-center justify-center rounded-md border border-[#d6cfbf] bg-white text-[#25312b]"
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close quiz menu"
                  title="Close quiz menu"
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
              <QuizMenu
                answeredCount={answeredCount}
                activeQuestionTotal={activeQuestions.length}
                progress={progress}
                score={score}
                sectionIndex={sectionIndex}
                onReset={resetQuiz}
                onSelectSection={goToSection}
              />
            </aside>
          </div>
        ) : null}

        <section className="rounded-md border border-[#ded7c8] bg-white">
          <div className="border-b border-[#e4dece] p-5 sm:p-6">
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-[#eee8da]">
              <div
                className="h-full rounded-full bg-[#25312b] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#777d70]">
                  {activeQuestions.length} questions in this practice set
                </p>
                <p className="mt-2 text-sm font-semibold text-[#697064]">
                  {isMultiAnswer ? "Select all that apply" : "Select one answer"}
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-tight text-[#202721] sm:text-3xl">
                  {question.prompt}
                </h2>
              </div>
              {complete ? (
                <div className="inline-flex items-center gap-2 rounded-md bg-[#25312b] px-3 py-2 text-sm font-semibold text-white">
                  <Trophy size={16} aria-hidden="true" />
                  Complete
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid gap-3 p-5 sm:p-6">
            {question.choices.map((choice, index) => {
              const selected = selectedAnswers.includes(index);
              const correct = question.answerIndices.includes(index);
              const showCorrect = answered && correct;
              const showWrong = answered && selected && !correct;

              return (
                <button
                  className={`flex min-h-16 items-center gap-3 rounded-md border p-4 text-left transition ${
                    showCorrect
                      ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                      : showWrong
                        ? "border-rose-600 bg-rose-50 text-rose-950"
                        : selected
                          ? "border-[#25312b] bg-[#f4f0e7]"
                          : "border-[#dfd8c8] bg-[#fffdf9] hover:border-[#8d927f]"
                  }`}
                  key={choice}
                  type="button"
                  onClick={() => chooseAnswer(index)}
                >
                  {showCorrect ? (
                    <CheckCircle2
                      className="shrink-0 text-emerald-700"
                      size={22}
                      aria-hidden="true"
                    />
                  ) : showWrong ? (
                    <XCircle
                      className="shrink-0 text-rose-700"
                      size={22}
                      aria-hidden="true"
                    />
                  ) : isMultiAnswer && selected ? (
                    <CheckSquare2
                      className="shrink-0 text-[#25312b]"
                      size={22}
                      aria-hidden="true"
                    />
                  ) : isMultiAnswer ? (
                    <Square
                      className="shrink-0 text-[#8a8f82]"
                      size={22}
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="shrink-0 text-[#8a8f82]"
                      size={22}
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-base font-medium leading-6">
                    {choice}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-[#e4dece] p-5 sm:p-6">
            {isMultiAnswer && !answered ? (
              <div className="mb-5 flex justify-end">
                <button
                  className="inline-flex h-11 items-center justify-center rounded-md bg-[#25312b] px-4 text-sm font-semibold text-white transition hover:bg-[#38453e] disabled:cursor-not-allowed disabled:bg-[#a8aa9f]"
                  type="button"
                  onClick={submitAnswer}
                  disabled={selectedAnswers.length === 0}
                >
                  Submit answers
                </button>
              </div>
            ) : null}
            {answered ? (
              <div
                className={`rounded-md border p-4 ${
                  isCorrect
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-rose-200 bg-rose-50"
                }`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em]">
                  {isCorrect ? "Correct" : "Review this"}
                </p>
                <p className="mt-2 leading-7 text-[#42483f]">
                  {question.explanation}
                </p>
                {question.codeExample ? (
                  <div className="mt-4 overflow-hidden rounded-md border border-[#d9d1bf] bg-[#1f2428]">
                    <div className="border-b border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#d8dece]">
                      Code example: {question.codeExample.title}
                    </div>
                    <pre className="overflow-x-auto p-4 text-sm leading-6 text-[#f8f4ea]">
                      <code>{question.codeExample.code}</code>
                    </pre>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="leading-7 text-[#656b61]">
                Choose an answer to reveal the explanation and unlock the next
                step.
              </p>
            )}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-[#696f66]">
                {section.title}: {questionIndex + 1}/{activeQuestions.length}
              </p>
              <button
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#25312b] px-4 text-sm font-semibold text-white transition hover:bg-[#38453e] disabled:cursor-not-allowed disabled:bg-[#a8aa9f]"
                type="button"
                onClick={goNext}
                disabled={!answered || complete}
              >
                <span>{complete ? "Finished" : "Next"}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>

            {complete ? (
              <PracticeSummary
                answers={answers}
                questions={activeQuestions}
                score={score}
                title={section.title}
              />
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function PracticeSummary({
  answers,
  questions,
  score,
  title,
}: {
  answers: AnswerMap;
  questions: QuizQuestion[];
  score: number;
  title: string;
}) {
  const missedQuestions = questions.filter(
    (question) => !isAnswerCorrect(question.answerIndices, answers[question.id]),
  );
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <section className="mt-8 border-t border-[#e4dece] pt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#777d70]">
            Practice summary
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-[#202721]">
            {title} results
          </h3>
        </div>
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#25312b] px-4 text-sm font-semibold text-white transition hover:bg-[#38453e]"
          type="button"
          onClick={() =>
            downloadPracticeReport({
              answers,
              questions,
              score,
              title,
            })
          }
        >
          <Download size={17} aria-hidden="true" />
          Export report
        </button>
        <div className="grid grid-cols-3 overflow-hidden rounded-md border border-[#e4dece] bg-[#fffdf9]">
          <Metric label="Score" value={`${score}/${questions.length}`} />
          <Metric label="Missed" value={`${missedQuestions.length}`} />
          <Metric label="Result" value={`${percentage}%`} />
        </div>
      </div>

      <div className="mt-5 rounded-md border border-[#ded7c8] bg-[#fbfaf6] p-4">
        <p className="text-base font-semibold text-[#202721]">
          {missedQuestions.length === 0
            ? "Clean run. Every answer was correct."
            : `Review ${missedQuestions.length} missed question${
                missedQuestions.length === 1 ? "" : "s"
              } before starting a new set.`}
        </p>
      </div>

      <div className="mt-5 space-y-3">
        {questions.map((summaryQuestion, index) => {
          const submittedAnswer = answers[summaryQuestion.id];
          const correct = isAnswerCorrect(
            summaryQuestion.answerIndices,
            submittedAnswer,
          );

          return (
            <details
              className="rounded-md border border-[#ded7c8] bg-[#fffdf9] p-4"
              key={summaryQuestion.id}
              open={!correct}
            >
              <summary className="cursor-pointer list-none">
                <div className="flex items-start gap-3">
                  {correct ? (
                    <CheckCircle2
                      className="mt-1 shrink-0 text-emerald-700"
                      size={20}
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-1 shrink-0 text-rose-700"
                      size={20}
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#777d70]">
                      Question {index + 1}
                    </p>
                    <p className="mt-1 text-base font-semibold leading-6 text-[#202721]">
                      {summaryQuestion.prompt}
                    </p>
                  </div>
                </div>
              </summary>

              <div className="mt-4 space-y-3 border-t border-[#e4dece] pt-4">
                <AnswerLine
                  label="Your answer"
                  value={formatAnswer(summaryQuestion, submittedAnswer)}
                />
                <AnswerLine
                  label="Correct answer"
                  value={formatCorrectAnswer(summaryQuestion)}
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777d70]">
                    Explanation
                  </p>
                  <p className="mt-1 leading-7 text-[#42483f]">
                    {summaryQuestion.explanation}
                  </p>
                </div>
                {summaryQuestion.codeExample ? (
                  <div className="overflow-hidden rounded-md border border-[#d9d1bf] bg-[#1f2428]">
                    <div className="border-b border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#d8dece]">
                      Code example: {summaryQuestion.codeExample.title}
                    </div>
                    <pre className="overflow-x-auto p-4 text-sm leading-6 text-[#f8f4ea]">
                      <code>{summaryQuestion.codeExample.code}</code>
                    </pre>
                  </div>
                ) : null}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

function AnswerLine({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777d70]">
        {label}
      </p>
      <p className="mt-1 rounded-md bg-[#f2ecdf] px-3 py-2 text-sm font-medium leading-6 text-[#202721]">
        {value}
      </p>
    </div>
  );
}

function QuizMenu({
  answeredCount,
  activeQuestionTotal,
  progress,
  score,
  sectionIndex,
  onReset,
  onSelectSection,
}: {
  answeredCount: number;
  activeQuestionTotal: number;
  progress: number;
  score: number;
  sectionIndex: number;
  onReset: () => void;
  onSelectSection: (sectionIndex: number) => void;
}) {
  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      <div className="rounded-md border border-[#ded7c8] bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#667064]">
              Learning score
            </p>
            <p className="mt-2 text-3xl font-semibold text-[#202721]">
              {score}/{activeQuestionTotal}
            </p>
          </div>
          <button
            className="inline-flex size-10 items-center justify-center rounded-md border border-[#d6cfbf] bg-white text-[#25312b] transition hover:border-[#25312b] hover:bg-[#f3efe4]"
            type="button"
            onClick={onReset}
            aria-label="Reset quiz"
            title="Reset quiz"
          >
            <RotateCcw size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-md border border-[#e4dece]">
          <Metric label="Answered" value={`${answeredCount}`} />
          <Metric label="Progress" value={`${progress}%`} />
        </div>
      </div>

      <div className="space-y-3">
        <p className="px-1 text-sm font-semibold uppercase tracking-[0.18em] text-[#667064]">
          Categories
        </p>
        {quizSections.map((item, index) => {
          const active = index === sectionIndex;

          return (
            <SectionButton
              active={active}
              accent={item.accent}
              title={item.title}
              onClick={() => onSelectSection(index)}
              key={item.id}
            />
          );
        })}
      </div>
    </div>
  );
}

function SectionButton({
  active,
  accent,
  title,
  onClick,
}: {
  active: boolean;
  accent: string;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`w-full rounded-md border bg-white p-4 text-left transition ${
        active
          ? "border-[#25312b] shadow-[0_8px_24px_rgba(31,36,40,0.08)]"
          : "border-[#ded7c8] hover:border-[#8d927f]"
      }`}
      type="button"
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <span
          className={`mt-1 size-3 rounded-full ${accent}`}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold text-[#242a25]">
            {title}
          </span>
        </span>
      </div>
    </button>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-r border-[#e4dece] p-4 last:border-r-0">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777d70]">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-[#202721]">{value}</p>
    </div>
  );
}

function createPracticeSets(seed: number): PracticeSets {
  return Object.fromEntries(
    quizSections.map((section, index) => [
      section.id,
      sampleQuestionIds(
        section.questions,
        practiceQuestionCount,
        seed + hashString(section.id) + index,
      ),
    ]),
  );
}

function sampleQuestionIds<T extends { id: string }>(
  questions: T[],
  count: number,
  seed: number,
) {
  const shuffled = [...questions];
  const random = seededRandom(seed);

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled.slice(0, Math.min(count, shuffled.length)).map((item) => item.id);
}

function seededRandom(seed: number) {
  let value = seed || 1;

  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function hashString(value: string) {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
}

function toggleSelectedIndex(selectedIndices: number[], choiceIndex: number) {
  if (selectedIndices.includes(choiceIndex)) {
    return selectedIndices.filter((index) => index !== choiceIndex);
  }

  return [...selectedIndices, choiceIndex].sort((left, right) => left - right);
}

function isAnswerCorrect(
  answerIndices: number[],
  submittedAnswer: SubmittedAnswer | undefined,
) {
  if (!submittedAnswer?.submitted) {
    return false;
  }

  const selected = [...submittedAnswer.selectedIndices].sort(
    (left, right) => left - right,
  );
  const correct = [...answerIndices].sort((left, right) => left - right);

  return (
    selected.length === correct.length &&
    selected.every((choiceIndex, index) => choiceIndex === correct[index])
  );
}

function formatAnswer(
  question: QuizQuestion,
  submittedAnswer: SubmittedAnswer | undefined,
) {
  if (!submittedAnswer?.submitted || submittedAnswer.selectedIndices.length === 0) {
    return "No answer submitted";
  }

  return submittedAnswer.selectedIndices
    .map((choiceIndex) => question.choices[choiceIndex])
    .filter((choice) => choice !== undefined)
    .join(", ");
}

function formatCorrectAnswer(question: QuizQuestion) {
  return question.answerIndices
    .map((choiceIndex) => question.choices[choiceIndex])
    .filter((choice) => choice !== undefined)
    .join(", ");
}

function downloadPracticeReport({
  answers,
  questions,
  score,
  title,
}: {
  answers: AnswerMap;
  questions: QuizQuestion[];
  score: number;
  title: string;
}) {
  const report = {
    title,
    completedAt: new Date().toISOString(),
    score,
    totalQuestions: questions.length,
    percentage: Math.round((score / questions.length) * 100),
    questions: questions.map((question, index) => {
      const submittedAnswer = answers[question.id];

      return {
        number: index + 1,
        id: question.id,
        prompt: question.prompt,
        isCorrect: isAnswerCorrect(question.answerIndices, submittedAnswer),
        selectedAnswers: getSelectedChoices(question, submittedAnswer),
        correctAnswers: getCorrectChoices(question),
        explanation: question.explanation,
        codeExample: question.codeExample ?? null,
      };
    }),
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${slugify(title)}-practice-report.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function getSelectedChoices(
  question: QuizQuestion,
  submittedAnswer: SubmittedAnswer | undefined,
) {
  if (!submittedAnswer?.submitted) {
    return [];
  }

  return submittedAnswer.selectedIndices
    .map((choiceIndex) => question.choices[choiceIndex])
    .filter((choice) => choice !== undefined);
}

function getCorrectChoices(question: QuizQuestion) {
  return question.answerIndices
    .map((choiceIndex) => question.choices[choiceIndex])
    .filter((choice) => choice !== undefined);
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
