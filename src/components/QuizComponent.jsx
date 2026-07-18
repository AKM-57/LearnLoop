import React, { useState, useEffect, useRef } from 'react';
import * as Icons from 'lucide-react';
import confetti from 'canvas-confetti';
import { getQuizForStage } from '../data/quizzes';

export default function QuizComponent({ stageId, stageTitle, onFinishQuiz }) {
  const quizQuestions = getQuizForStage(stageId, stageTitle);
  const [currentIdx, setCurrentIdx] = useState(0);
  
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  
  const [streakCount, setStreakCount] = useState(0);
  const [totalXpEarned, setTotalXpEarned] = useState(0);
  const [shakeActive, setShakeActive] = useState(false);
  
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef(null);

  const [hasUsed5050, setHasUsed5050] = useState(false);
  const [hasUsedHint, setHasUsedHint] = useState(false);
  const [disabledOptionIndices, setDisabledOptionIndices] = useState([]);
  const [showHintModal, setShowHintModal] = useState(false);

  const currentQuestion = quizQuestions[currentIdx];
  const totalQuestions = quizQuestions.length;

  useEffect(() => {
    if (quizFinished) return;
    
    setTimeLeft(30);
    setDisabledOptionIndices([]);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIdx, quizFinished]);

  const handleTimeOut = () => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOptionIdx(null);
    setStreakCount(0);
    setShakeActive(true);
    setTimeout(() => setShakeActive(false), 300);
  };

  const handleOptionClick = (optionIdx) => {
    if (isAnswered) return;
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setSelectedOptionIdx(optionIdx);
    setIsAnswered(true);
    
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      const newStreak = streakCount + 1;
      setStreakCount(newStreak);
      
      const xpAdded = 100 + (newStreak * 25);
      setTotalXpEarned(prev => prev + xpAdded);
    } else {
      setStreakCount(0);
      setShakeActive(true);
      setTimeout(() => setShakeActive(false), 300);
    }
  };

  const handleUse5050 = () => {
    if (isAnswered || hasUsed5050) return;
    
    const correctIdx = currentQuestion.correctIndex;
    const incorrectIndices = [0, 1, 2, 3].filter(idx => idx !== correctIdx);
    
    const disabled = [];
    while (disabled.length < 2) {
      const randIdx = incorrectIndices[Math.floor(Math.random() * incorrectIndices.length)];
      if (!disabled.includes(randIdx)) {
        disabled.push(randIdx);
      }
    }
    
    setDisabledOptionIndices(disabled);
    setHasUsed5050(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 < totalQuestions) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      if (score === totalQuestions) {
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#6366f1', '#10b981']
          });
        } catch (e) {}
      }
    }
  };

  const getHintText = () => {
    if (currentQuestion.hint) return currentQuestion.hint;
    const correctVal = currentQuestion.options[currentQuestion.correctIndex];
    return `Hint: Analyze option values carefully. The correct choice corresponds to the definitions described in the roadmap tasks checklist.`;
  };

  if (quizFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    let feedbackTitle = "Practice Finished";
    let feedbackDesc = "Review the concepts in the roadmap and try again to improve your score.";

    if (percentage === 100) {
      feedbackTitle = "Perfect Score!";
      feedbackDesc = "Outstanding work! You have completely mastered this milestone's concepts.";
    } else if (percentage >= 60) {
      feedbackTitle = "Quiz Cleared";
      feedbackDesc = "Good job! You have demonstrated solid comprehension of this milestone.";
    }

    return (
      <div className="flex-1 w-full max-w-xl mx-auto px-6 py-12 flex flex-col items-center justify-center animate-fade-in">
        <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center shadow-md">
          
          <h2 className="text-xl font-bold tracking-tight text-zinc-50 mb-2">
            {feedbackTitle}
          </h2>
          <p className="text-zinc-400 text-xs max-w-sm mx-auto mb-6 leading-relaxed">
            {feedbackDesc}
          </p>

          {/* Stats Dashboard */}
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
            <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-lg">
              <p className="text-[10px] uppercase font-bold text-zinc-500">Correct</p>
              <p className="text-2xl font-bold font-mono text-zinc-200 mt-1">{score} / {totalQuestions}</p>
            </div>
            
            <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-lg">
              <p className="text-[10px] uppercase font-bold text-zinc-500">XP Earned</p>
              <p className="text-2xl font-bold font-mono text-indigo-400 mt-1">+{totalXpEarned}</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => {
                setCurrentIdx(0);
                setSelectedOptionIdx(null);
                setIsAnswered(false);
                setScore(0);
                setQuizFinished(false);
                setStreakCount(0);
                setTotalXpEarned(0);
                setHasUsed5050(false);
                setHasUsedHint(false);
              }}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded text-xs font-semibold border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 transition-colors cursor-pointer"
            >
              <Icons.RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
              <span>Retake</span>
            </button>
            
            <button
              onClick={() => onFinishQuiz(score >= 3, score === totalQuestions, totalXpEarned)}
              className="flex items-center justify-center gap-1.5 px-5 py-2 rounded text-xs font-bold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <span>Done</span>
              <Icons.ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / totalQuestions) * 100);

  return (
    <div className={`flex-1 w-full max-w-2xl mx-auto px-6 py-8 flex flex-col justify-center transition-transform duration-150 ${
      shakeActive ? "animate-shake" : ""
    }`}>
      
      {/* Top Details */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">{stageTitle} Quiz</span>
          <p className="text-xs text-zinc-500 mt-0.5">Question {currentIdx + 1} of {totalQuestions}</p>
        </div>

        {/* Flat Timer */}
        <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
          <Icons.Clock className="w-3.5 h-3.5 text-zinc-500" />
          <span className={timeLeft <= 8 && !isAnswered ? 'text-red-400 font-bold' : ''}>
            {isAnswered ? 'Done' : `${timeLeft}s remaining`}
          </span>
        </div>
      </div>

      {/* Lifelines */}
      <div className="flex items-center justify-between gap-4 mb-5 p-3 rounded-lg border border-zinc-800 bg-zinc-900/40">
        <div className="flex gap-2">
          <button
            onClick={handleUse5050}
            disabled={isAnswered || hasUsed5050}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] font-semibold border transition-colors cursor-pointer ${
              hasUsed5050 
                ? "bg-zinc-950 border-zinc-900 text-zinc-700 cursor-not-allowed opacity-50"
                : "bg-zinc-900 hover:bg-zinc-850 border-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Icons.Scissors className="w-3 h-3" />
            <span>50/50</span>
          </button>
          
          <button
            onClick={() => !isAnswered && !hasUsedHint && setShowHintModal(true)}
            disabled={isAnswered || hasUsedHint}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] font-semibold border transition-colors cursor-pointer ${
              hasUsedHint 
                ? "bg-zinc-950 border-zinc-900 text-zinc-700 cursor-not-allowed opacity-50"
                : "bg-zinc-900 hover:bg-zinc-850 border-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Icons.HelpCircle className="w-3 h-3" />
            <span>Hint</span>
          </button>
        </div>

        {streakCount > 0 && (
          <span className="text-[10px] font-bold text-orange-400 font-mono">
            Streak: {streakCount}x
          </span>
        )}
      </div>

      {/* Question Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-5 shadow-sm">
        <h3 className="text-base md:text-lg font-semibold text-zinc-100 leading-relaxed">
          {currentQuestion.question}
        </h3>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {currentQuestion.options.map((option, oIdx) => {
          const isDisabled = disabledOptionIndices.includes(oIdx);
          
          let btnClass = "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-200 hover:border-zinc-750 cursor-pointer";
          let icon = null;

          if (isAnswered) {
            const isCorrectOption = oIdx === currentQuestion.correctIndex;
            const isSelectedOption = oIdx === selectedOptionIdx;

            if (isCorrectOption) {
              btnClass = "border-emerald-500 bg-emerald-500/5 text-emerald-400 font-medium cursor-default";
              icon = <Icons.CheckCircle className="w-4.5 h-4.5 text-emerald-400" />;
            } else if (isSelectedOption) {
              btnClass = "border-red-500 bg-red-500/5 text-red-400 font-medium cursor-default";
              icon = <Icons.XCircle className="w-4.5 h-4.5 text-red-400" />;
            } else {
              btnClass = "border-zinc-900 bg-zinc-950/20 text-zinc-600 opacity-40 cursor-default";
            }
          } else if (isDisabled) {
            btnClass = "border-zinc-900 bg-zinc-950/20 text-zinc-700 opacity-30 cursor-not-allowed";
          }

          return (
            <button
              key={oIdx}
              onClick={() => handleOptionClick(oIdx)}
              disabled={isAnswered || isDisabled}
              className={`w-full p-3.5 rounded-lg border flex items-center justify-between gap-3 text-left text-xs md:text-sm transition-all ${btnClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-zinc-500 w-5.5 h-5.5 rounded-full bg-zinc-950 border border-zinc-850 flex items-center justify-center flex-shrink-0">
                  {String.fromCharCode(65 + oIdx)}
                </span>
                <span className="leading-relaxed">{option}</span>
              </div>
              {icon}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {isAnswered && (
        <div className="mt-6 space-y-4 animate-fade-in">
          <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950/50">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
              Explanation
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 px-4 py-2 rounded text-xs font-bold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <span>{currentIdx + 1 === totalQuestions ? 'Finish' : 'Next'}</span>
              <Icons.ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Hint Modal */}
      {showHintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6">
          <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative shadow-lg animate-fade-in">
            <h4 className="font-bold text-sm text-zinc-200 mb-2">Hint</h4>
            <p className="text-xs text-zinc-400 leading-relaxed mb-5">
              {getHintText()}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setHasUsedHint(true);
                  setShowHintModal(false);
                }}
                className="px-4 py-1.5 rounded text-xs font-semibold bg-zinc-800 text-zinc-150 hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
