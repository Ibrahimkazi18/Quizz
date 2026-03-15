import { useState } from "react";
import { QuizQuestion } from "@/data/quizQuestions";
import QuizOption from "./QuizOption";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  total: number;
  onAnswer: (correct: boolean) => void;
}

const QuizCard = ({ question, questionNumber, total, onAnswer }: QuizCardProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (index: number) => {
    if (revealed) return;
    setSelectedIndex(index);
  };

  const handleConfirm = () => {
    if (selectedIndex === null) return;
    setRevealed(true);
  };

  const handleNext = () => {
    onAnswer(selectedIndex === question.correctIndex);
    setSelectedIndex(null);
    setRevealed(false);
  };

  const isCorrect = selectedIndex === question.correctIndex;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-2">
        Question {questionNumber} of {total}
      </p>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-8">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3 mb-8">
        {question.options.map((opt, i) => (
          <QuizOption
            key={i}
            label={opt}
            index={i}
            selected={selectedIndex === i}
            correct={revealed ? i === question.correctIndex : null}
            onClick={() => handleSelect(i)}
            disabled={revealed}
          />
        ))}
      </div>

      {revealed && (
        <div className={`flex items-center gap-2 mb-6 text-sm font-medium ${isCorrect ? "text-success" : "text-destructive"}`}>
          {isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
          {isCorrect ? "Correct!" : `Wrong — the answer is "${question.options[question.correctIndex]}"`}
        </div>
      )}

      <div className="flex justify-end">
        {!revealed ? (
          <Button onClick={handleConfirm} disabled={selectedIndex === null} size="lg">
            Confirm
          </Button>
        ) : (
          <Button onClick={handleNext} size="lg" className="gap-2">
            {questionNumber === total ? "See Results" : "Next"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
