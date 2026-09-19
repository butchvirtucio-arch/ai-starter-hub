"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/data/quizzes";

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const question = questions[index];

  if (done) {
    return (
      <div className="rounded-3xl border border-line bg-paper p-6 shadow-[var(--shadow)] md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
          Quiz complete
        </p>
        <h3 className="font-display mt-2 text-2xl font-semibold text-ink">
          You scored {score} / {questions.length}
        </h3>
        <p className="mt-2 text-ink-soft">
          {score === questions.length
            ? "Excellent—ready for a practice lab or business template."
            : "Review the explanations, then retry when you’re ready."}
        </p>
        <button
          type="button"
          className="focus-ring mt-6 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-paper hover:bg-teal-deep"
          onClick={() => {
            setIndex(0);
            setSelected(null);
            setScore(0);
            setDone(false);
          }}
        >
          Retry quiz
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-paper p-6 shadow-[var(--shadow)] md:p-8">
      <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
        <span>Foundations quiz</span>
        <span>
          {index + 1} / {questions.length}
        </span>
      </div>
      <h3 className="font-display mt-4 text-xl font-semibold text-ink md:text-2xl">
        {question.prompt}
      </h3>
      <ul className="mt-5 space-y-2">
        {question.choices.map((choice, choiceIndex) => {
          const isSelected = selected === choiceIndex;
          const isCorrect = choiceIndex === question.answerIndex;
          const showState = selected !== null;
          return (
            <li key={choice}>
              <button
                type="button"
                disabled={selected !== null}
                onClick={() => {
                  setSelected(choiceIndex);
                  if (choiceIndex === question.answerIndex) {
                    setScore((prev) => prev + 1);
                  }
                }}
                className={`focus-ring w-full rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  showState && isCorrect
                    ? "border-teal bg-teal-soft text-teal-deep"
                    : showState && isSelected
                      ? "border-amber bg-amber-soft text-ink"
                      : "border-line bg-mist/60 text-ink hover:border-teal/40"
                }`}
              >
                {choice}
              </button>
            </li>
          );
        })}
      </ul>
      {selected !== null ? (
        <div className="mt-5 rounded-2xl bg-mist px-4 py-3 text-sm leading-relaxed text-ink-soft">
          {question.explanation}
          <div className="mt-4">
            <button
              type="button"
              className="focus-ring rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
              onClick={() => {
                if (index + 1 >= questions.length) {
                  setDone(true);
                } else {
                  setIndex((prev) => prev + 1);
                  setSelected(null);
                }
              }}
            >
              {index + 1 >= questions.length ? "See results" : "Next question"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
