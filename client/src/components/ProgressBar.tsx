import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;
  
  return (
    <div className="w-full space-y-2" data-testid="progress-container">
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <span>Questão {current} de {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <Progress value={percentage} className="h-2" data-testid="progress-bar" />
    </div>
  );
}
