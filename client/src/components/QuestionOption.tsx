import { Check } from "lucide-react";

interface QuestionOptionProps {
  text: string;
  icon?: string;
  selected?: boolean;
  onClick: () => void;
  className?: string;
}

export default function QuestionOption({
  text,
  icon,
  selected = false,
  onClick,
  className = ""
}: QuestionOptionProps) {
  return (
    <button
      onClick={onClick}
      data-testid={`option-${text.toLowerCase().replace(/\s+/g, '-')}`}
      className={`
        w-full text-left p-5 rounded-lg border-2 transition-all duration-300 ease-out
        transform hover:scale-[1.02] active:scale-[0.98]
        ${selected 
          ? 'border-[#FFD700] bg-[#FFD700]/10 shadow-lg shadow-[#FFD700]/20' 
          : 'border-gray-700 bg-transparent hover:border-[#FFD700] hover:bg-[#FFD700]/5'
        }
        ${className}
      `}
    >
      <div className="flex items-center gap-3">
        {icon && <span className="text-2xl transition-transform duration-300 inline-block hover:scale-110">{icon}</span>}
        {selected && !icon && (
          <div className="w-5 h-5 rounded-full bg-[#FFD700] flex items-center justify-center flex-shrink-0 animate-in fade-in zoom-in duration-200">
            <Check className="w-3 h-3 text-black" />
          </div>
        )}
        <span className="text-white text-base font-medium flex-1">{text}</span>
      </div>
    </button>
  );
}
