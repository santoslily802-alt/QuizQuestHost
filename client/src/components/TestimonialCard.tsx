import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  image: string;
  text: string;
  rating: number;
}

export default function TestimonialCard({ name, image, text, rating }: TestimonialCardProps) {
  return (
    <Card className="p-6 space-y-4 hover-elevate transition-all duration-300" data-testid={`testimonial-${name.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="flex items-center gap-4">
        <img 
          src={image} 
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
        />
        <div className="flex-1">
          <div className="font-semibold text-lg">{name}</div>
          <div className="flex gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted'}`}
              />
            ))}
          </div>
        </div>
      </div>
      
      <p className="text-muted-foreground leading-relaxed">
        {text}
      </p>
    </Card>
  );
}
