import TestimonialCard from '../TestimonialCard';
import testimonialImage from "@assets/photo_7_2025-10-29_01-17-10_1762202588072.jpg";

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-lg">
      <TestimonialCard 
        name="Cliente Satisfeito"
        image={testimonialImage}
        text="Show de bola! Sauvage selado, estava atrás tem um tempo. J'adore nem se fala. Grato pela sua atenção no pré e pós-venda e de toda a sua equipe. Continuem assim, parabéns pela responsabilidade e compromisso com o cliente. Grande abraço!"
        rating={5}
      />
    </div>
  );
}
