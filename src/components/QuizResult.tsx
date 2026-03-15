import { Button } from "@/components/ui/button";
import { RotateCcw, Trophy } from "lucide-react";

interface QuizResultProps {
  score: number;
  total: number;
  onRestart: () => void;
}

const QuizResult = ({ score, total, onRestart }: QuizResultProps) => {
  const pct = Math.round((score / total) * 100);

  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
        <Trophy className="h-10 w-10 text-primary" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight mb-2">Quiz Complete!</h2>
      <p className="text-muted-foreground mb-8">Here's how you did</p>

      <div className="rounded-2xl border-2 border-border bg-card p-8 mb-8">
        <p className="text-6xl font-black tracking-tighter text-foreground">{pct}%</p>
        <p className="mt-2 text-muted-foreground font-medium">
          {score} out of {total} correct
        </p>
      </div>

      <Button onClick={onRestart} size="lg" className="gap-2">
        <RotateCcw className="h-4 w-4" />
        Try Again
      </Button>
    </div>
  );
};

export default QuizResult;
