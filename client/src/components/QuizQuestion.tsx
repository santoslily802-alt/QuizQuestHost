import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";

interface QuizOption {
  id: string;
  text: string;
  icon?: string;
}

interface QuizQuestionProps {
  question: string;
  options: QuizOption[];
  onAnswer: (answerId: string) => void;
}

export default function QuizQuestion({ question, options, onAnswer }: QuizQuestionProps) {
  const [selected, setSelected] = useState<string | null>(null);
  
  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => {
      onAnswer(id);
    }, 300);
  };
  
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-2xl md:text-4xl font-semibold text-foreground leading-tight">
          {question}
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => (
          <Card
            key={option.id}
            className={`p-6 cursor-pointer transition-all duration-300 hover-elevate border-2 ${
              selected === option.id 
                ? 'border-primary bg-primary/5' 
                : 'border-card-border'
            }`}
            onClick={() => handleSelect(option.id)}
            data-testid={`option-${option.id}`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                {option.icon && (
                  <div className="text-3xl">{option.icon}</div>
                )}
                <span className="text-lg font-medium">{option.text}</span>
              </div>
              {selected === option.id && (
                <div className="bg-primary text-primary-foreground rounded-full p-1">
                  <Check className="w-5 h-5" />
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
