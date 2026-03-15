import { cn } from "@/lib/utils";

interface QuizOptionProps {
  label: string;
  index: number;
  selected: boolean;
  correct: boolean | null; // null = not revealed yet
  onClick: () => void;
  disabled: boolean;
}

const letters = ["A", "B", "C", "D"];

const QuizOption = ({ label, index, selected, correct, onClick, disabled }: QuizOptionProps) => {
  const revealed = correct !== null;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full flex items-center gap-4 rounded-lg border-2 px-5 py-4 text-left transition-all duration-200",
        "hover:border-primary/60 hover:shadow-sm",
        "disabled:cursor-default disabled:hover:shadow-none",
        !revealed && !selected && "border-border bg-card",
        !revealed && selected && "border-primary bg-primary/5",
        revealed && selected && correct && "border-success bg-success/10",
        revealed && selected && !correct && "border-destructive bg-destructive/10",
        revealed && !selected && correct && "border-success/50 bg-success/5",
        revealed && !selected && !correct && "border-border bg-card opacity-50",
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-sm font-bold tracking-wide transition-colors",
          !revealed && !selected && "bg-muted text-muted-foreground",
          !revealed && selected && "bg-primary text-primary-foreground",
          revealed && selected && correct && "bg-success text-success-foreground",
          revealed && selected && !correct && "bg-destructive text-destructive-foreground",
          revealed && !selected && correct && "bg-success/20 text-success",
          revealed && !selected && !correct && "bg-muted text-muted-foreground",
        )}
      >
        {letters[index]}
      </span>
      <span className="text-[0.95rem] font-medium leading-snug">{label}</span>
    </button>
  );
};

export default QuizOption;
