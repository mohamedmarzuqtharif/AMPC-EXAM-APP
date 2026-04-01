import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calculator } from "../components/Calculator";
import { QuestionCard } from "../components/QuestionCard";
import { QuestionPalette } from "../components/QuestionPalette";
import { SectionTabs } from "../components/SectionTabs";
import { Timer } from "../components/Timer";
import { useExam } from "../context/ExamContext";
import { useCountdown } from "../hooks/useCountdown";
import { getPaletteStatus } from "../utils/examEngine";

export function Test() {
  const navigate = useNavigate();
  const { activeExam, finishExam } = useExam();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [visited, setVisited] = useState({});
  const [markedForReview, setMarkedForReview] = useState({});
  const subjects = useMemo(
    () => Array.from(new Set((questions || []).map((question) => question.subject))),
    [questions]
  );
  const sectionQuestions = useMemo(
    () =>
      subjects.reduce((accumulator, subject) => {
        accumulator[subject] = (questions || []).filter((question) => question.subject === subject);
        return accumulator;
      }, {}),
    [questions, subjects]
  );
  const [activeSubject, setActiveSubject] = useState(subjects[0] || "aptitude");
  const [sectionPositions, setSectionPositions] = useState({});

  useEffect(() => {
    setQuestions(Array.isArray(activeExam?.questions) ? activeExam.questions : []);
  }, [activeExam]);

  useEffect(() => {
    if (!activeExam && !questions.length) {
      navigate("/");
    }
  }, [activeExam, questions, navigate]);

  useEffect(() => {
    if (!questions.length) {
      return;
    }

    setVisited((current) => ({
      ...current,
      [questions[currentIndex]?.id]: true
    }));
    const currentSubject = questions[currentIndex]?.subject;
    if (!currentSubject) {
      return;
    }
    setActiveSubject(currentSubject);
    setSectionPositions((current) => ({
      ...current,
      [currentSubject]: currentIndex
    }));
  }, [questions, currentIndex]);

  async function handleSubmit() {
    if (!questions || questions.length === 0) {
      console.error("Questions not loaded");
      return;
    }

    const result = await finishExam({
      questions,
      answers,
      durationMinutes: activeExam.durationMinutes
    });

    if (result) {
      navigate("/result");
    }
  }

  const secondsLeft = useCountdown((activeExam?.durationMinutes || 0) * 60, handleSubmit);

  if (!questions.length) {
    return <p>Loading...</p>;
  }

  const question = questions[currentIndex];
  if (!question) {
    return <p>Loading...</p>;
  }
  const activeSection = sectionQuestions[activeSubject] || [];
  const activeSectionIndex = Math.max(
    activeSection.findIndex((item) => item.id === question.id),
    0
  );

  function jumpToSubject(subject) {
    setActiveSubject(subject);
    const targetIndex =
      sectionPositions[subject] ??
      questions.findIndex((item) => item.subject === subject);

    if (targetIndex >= 0) {
      setCurrentIndex(targetIndex);
    }
  }

  function moveWithinSection(direction) {
    const nextLocalIndex = activeSectionIndex + direction;
    if (nextLocalIndex < 0 || nextLocalIndex >= activeSection.length) {
      return;
    }

    const nextQuestion = activeSection[nextLocalIndex];
    const nextGlobalIndex = questions.findIndex((item) => item.id === nextQuestion.id);
    if (nextGlobalIndex >= 0) {
      setCurrentIndex(nextGlobalIndex);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionTabs
            subjects={subjects}
            activeSubject={activeSubject}
            onChange={jumpToSubject}
            sectionCounts={Object.fromEntries(subjects.map((subject) => [subject, sectionQuestions[subject]?.length || 0]))}
          />
          <div className="flex items-center gap-3">
            <Timer seconds={secondsLeft} />
            <button
              type="button"
              onClick={handleSubmit}
              className="rounded-2xl bg-red-500 px-5 py-3 font-semibold text-white"
            >
              Submit Test
            </button>
          </div>
        </div>
        <QuestionCard
          question={question}
          currentIndex={activeSectionIndex}
          totalQuestions={activeSection.length}
          answer={answers[question.id]}
          onAnswer={(value) => setAnswers((current) => ({ ...current, [question.id]: value }))}
        />
        <div className="rounded-[24px] bg-white px-5 py-4 text-sm shadow-panel dark:bg-exam-panel">
          Section position: {activeSubject} question {activeSectionIndex + 1} of {activeSection.length}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] bg-white p-5 shadow-panel dark:bg-exam-panel">
          <button
            type="button"
            disabled={activeSectionIndex === 0}
            onClick={() => moveWithinSection(-1)}
            className="rounded-2xl bg-slate-200 px-5 py-3 font-medium disabled:opacity-40 dark:bg-white/10"
          >
            Previous
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() =>
                setMarkedForReview((current) => ({
                  ...current,
                  [question.id]: !current[question.id]
                }))
              }
              className="rounded-2xl bg-amber-500 px-5 py-3 font-medium text-white"
            >
              Mark for Review
            </button>
            <button
              type="button"
              onClick={() => moveWithinSection(1)}
              disabled={activeSectionIndex === activeSection.length - 1}
              className="rounded-2xl bg-brand-600 px-5 py-3 font-medium text-white"
            >
              Next
            </button>
          </div>
        </div>
      </div>
      <QuestionPalette
        questions={activeSection}
        currentIndex={activeSectionIndex}
        getStatus={(questionId) => getPaletteStatus(questionId, answers, visited, markedForReview)}
        onJump={(localIndex) => {
          const nextQuestion = activeSection[localIndex];
          const nextGlobalIndex = questions.findIndex((item) => item.id === nextQuestion.id);
          if (nextGlobalIndex >= 0) {
            setCurrentIndex(nextGlobalIndex);
          }
        }}
      />
      <Calculator />
    </div>
  );
}
