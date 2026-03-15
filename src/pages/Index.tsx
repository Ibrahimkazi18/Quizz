import { useState } from "react";
import { quizQuestions } from "@/data/quizQuestions";
import QuizCard from "@/components/QuizCard";
import QuizResult from "@/components/QuizResult";
import { Progress } from "@/components/ui/progress";
import { Brain } from "lucide-react";

const Index = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (correct: boolean) => {
    if (correct) setScore((s) => s + 1);
    if (currentIndex + 1 >= quizQuestions.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
  };

  const progress = finished
    ? 100
    : (currentIndex / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-2xl mx-auto flex items-center gap-3 px-6 py-4">
          <Brain className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold tracking-tight">QuizSnap</span>
        </div>
      </header>

      {/* Progress */}
      <div className="max-w-2xl mx-auto w-full px-6 pt-6">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Content */}
      <main className="flex-1 flex items-center px-6 py-12">
        {finished ? (
          <QuizResult score={score} total={quizQuestions.length} onRestart={handleRestart} />
        ) : (
          <QuizCard
            key={currentIndex}
            question={quizQuestions[currentIndex]}
            questionNumber={currentIndex + 1}
            total={quizQuestions.length}
            onAnswer={handleAnswer}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
