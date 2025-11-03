import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import perfumeImage from "@assets/photo_1_2025-10-29_01-17-10_1762202588067.jpg";

interface HeroSectionProps {
  onStartQuiz: () => void;
}

export default function HeroSection({ onStartQuiz }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${perfumeImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-24 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Perfumes Importados Originais
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Descubra Seu
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
              Perfume Ideal
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Responda nosso quiz personalizado e receba recomendações de fragrâncias premium que combinam perfeitamente com sua personalidade e estilo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 h-auto"
              onClick={onStartQuiz}
              data-testid="button-start-quiz"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Iniciar Quiz Agora
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 h-auto backdrop-blur-sm bg-background/50"
              data-testid="button-learn-more"
            >
              Saber Mais
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground mt-1">Originais</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground mt-1">Clientes Felizes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24h</div>
              <div className="text-sm text-muted-foreground mt-1">Entrega Rápida</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
