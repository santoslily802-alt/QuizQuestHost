import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

interface WelcomePageProps {
  onStart: () => void;
}

export default function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-4xl mx-auto text-center space-y-12">
        <Logo className="mb-8" />

        <div className="space-y-6">
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight font-serif">
            Me responda uma coisa…
          </h1>
          <p className="text-white text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Você gostaria de economizar até 70% na compra de perfumes importados originais para o seu uso próprio, ter acesso facilitado as fontes dos donos de lojas de shopping e descobrir um jeito simples de ainda fazer Renda extra ?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-12">
          <div className="border-2 border-gray-700 rounded-lg p-6 text-left space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFD700] flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-white font-semibold text-lg">70% de Economia</h3>
            <p className="text-gray-400 text-sm">
              Economize muito na compra de perfumes importados originais.
            </p>
          </div>

          <div className="border-2 border-gray-700 rounded-lg p-6 text-left space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFD700] flex items-center justify-center">
              <span className="text-2xl">💸</span>
            </div>
            <h3 className="text-white font-semibold text-lg">Renda Extra</h3>
            <p className="text-gray-400 text-sm">
              Veja se você tem perfil para lucrar com isso e ter uma renda extra.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <Button
            onClick={onStart}
            data-testid="button-start"
            className="bg-[#FFD700] hover:bg-[#FFD700]/90 text-black font-semibold text-lg px-12 py-6 rounded-xl uppercase tracking-wide min-h-[56px]"
          >
            Sim, com certeza!
          </Button>
          <Button
            onClick={onStart}
            variant="outline"
            data-testid="button-skip"
            className="border-2 border-white text-white font-semibold text-lg px-12 py-6 rounded-xl uppercase tracking-wide min-h-[56px] bg-transparent hover:bg-white/10"
          >
            Até parece um sonho
          </Button>
        </div>
      </div>
    </div>
  );
}
