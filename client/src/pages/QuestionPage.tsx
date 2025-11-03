import { useState } from "react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import ProgressBar from "@/components/ProgressBar";
import QuestionOption from "@/components/QuestionOption";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Question } from "@shared/schema";

interface QuestionPageProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string, timeSpent: number) => void;
}

export default function QuestionPage({
  question,
  questionNumber,
  totalQuestions,
  onAnswer
}: QuestionPageProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [startTime] = useState(Date.now());

  const isMultiSelect = question.options.length > 2 && questionNumber === 3;

  const handleOptionClick = (optionId: string) => {
    if (isMultiSelect) {
      setSelectedAnswers(prev =>
        prev.includes(optionId)
          ? prev.filter(id => id !== optionId)
          : [...prev, optionId]
      );
    } else {
      setSelectedAnswers([optionId]);
      
      setTimeout(() => {
        const timeSpent = Math.floor((Date.now() - startTime) / 1000);
        onAnswer(optionId, timeSpent);
      }, 300);
    }
  };

  const handleNext = () => {
    if (selectedAnswers.length > 0) {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      onAnswer(selectedAnswers.join(","), timeSpent);
    }
  };

  if (questionNumber === 4) {
    return (
      <div className="min-h-screen bg-black flex flex-col px-6 py-8">
        <div className="w-full max-w-4xl mx-auto">
          <Logo className="mb-8" />
          <ProgressBar current={questionNumber} total={totalQuestions} className="mb-12" />

          <div className="space-y-8">
            <h2 className="text-white text-2xl md:text-3xl font-semibold text-center leading-tight font-serif">
              {question.title}
            </h2>

            {question.subtitle && (
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-r from-green-600/20 to-green-700/20 border-2 border-green-600 rounded-lg p-6">
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">📈</div>
                    <p className="text-green-400 text-lg font-semibold">{question.subtitle}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4 max-w-2xl mx-auto">
              {question.options.map((option) => (
                <QuestionOption
                  key={option.id}
                  text={option.text}
                  icon={option.icon}
                  selected={selectedAnswers.includes(option.id)}
                  onClick={() => handleOptionClick(option.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (questionNumber === 5) {
    return (
      <div className="min-h-screen bg-black flex flex-col px-6 py-8">
        <div className="w-full max-w-4xl mx-auto">
          <Logo className="mb-8" />
          <ProgressBar current={questionNumber} total={totalQuestions} className="mb-12" />

          <div className="space-y-8">
            <h2 className="text-white text-2xl md:text-3xl font-semibold text-center leading-tight font-serif">
              {question.title}
            </h2>

            <div className="my-8">
              <TestimonialsCarousel />
            </div>

            <div className="space-y-4 max-w-2xl mx-auto">
              {question.options.map((option) => (
                <QuestionOption
                  key={option.id}
                  text={option.text}
                  icon={option.icon}
                  selected={selectedAnswers.includes(option.id)}
                  onClick={() => handleOptionClick(option.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (questionNumber === 6) {
    return (
      <div className="min-h-screen bg-black flex flex-col px-6 py-8">
        <WhatsAppButton />
        <div className="w-full max-w-4xl mx-auto">
          <Logo className="mb-8" />
          <ProgressBar current={questionNumber} total={totalQuestions} className="mb-12" />

          <div className="space-y-10">
            <h2 className="text-[#FFD700] text-3xl md:text-4xl font-bold text-center font-serif">
              Veja a Transformação
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <div className="border-2 border-red-600 rounded-lg p-6 space-y-4">
                <h3 className="text-red-500 font-bold text-2xl">Antes</h3>
                <ul className="space-y-3 text-white">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">❌</span>
                    <span>Comprando errado e Perdendo dinheiro</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">❌</span>
                    <span>Sem vender por falta de conhecimento</span>
                  </li>
                </ul>
              </div>

              <div className="border-2 border-green-600 rounded-lg p-6 space-y-4">
                <h3 className="text-green-500 font-bold text-2xl">Depois</h3>
                <ul className="space-y-3 text-white">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✅</span>
                    <span>Comprando certo Economizando até 70%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✅</span>
                    <span>Lucrando de R$ 150 à 400 Por venda feita.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center space-y-6">
              <Button
                onClick={() => window.open("https://payment.ticto.app/O9F6EC239", "_blank")}
                data-testid="button-conversion"
                className="bg-[#FFD700] hover:bg-[#FFD700]/90 text-black font-bold text-base md:text-lg px-8 md:px-12 py-6 rounded-xl min-h-[56px] w-full md:w-auto"
              >
                Comprar agora por 12x R$ 20,37
              </Button>

              <div className="max-w-3xl mx-auto space-y-4 bg-gray-900/50 border border-gray-800 rounded-lg p-6">
                <div className="space-y-3">
                  {[
                    "✅ Acesso imediato a área de membros, com aulas práticas e objetivas com orientações sobre como funciona o NAIPER'S CLUB.",
                    "✅ Acesso imediato a Comunidade no WhatsApp para ter acesso a ofertas diárias, liquidações e saldões exclusivos.",
                    "✅ Bônus extra 01: Acesso a Tríade da Fortuna, conteúdos diários no Telegram, treinamentos e conferências de vendas semanais para quem está cogitando transformar a oportunidade em um negócio.",
                    "✅ Bônus extra 02: Acesso ao 1EM7 para aprender a fazer R$ 1.000 reais por semana com perfumes importados.",
                    "✅ Bônus Extra 03: Script de atendimento via WhatsApp para vender para qualquer tipo de pessoa.",
                    "✅ Suporte diário + acesso a estoque com mais de 300 tipos de perfumes entre árabes, designers e perfumes de nicho a pronta entrega.",
                    "✅ Acesso a tabelas e Books promocionais das importadoras oficiais (A FONTE OFICIAL)",
                    "✅ Tudo isso com acesso por 12 meses."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3 text-left">
                      <span className="text-gray-300 text-sm md:text-base leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-white text-lg font-semibold">
                Naiper's Club o seu novo jeito de viver, consumir e lucrar com perfumes importados!
              </p>

              <Button
                onClick={() => window.open("https://payment.ticto.app/O9F6EC239", "_blank")}
                data-testid="button-conversion-2"
                className="bg-[#FFD700] hover:bg-[#FFD700]/90 text-black font-bold text-base md:text-lg px-8 md:px-12 py-6 rounded-xl min-h-[56px] w-full md:w-auto"
              >
                Comprar agora por 12x R$ 20,37
              </Button>

              <div className="flex flex-wrap justify-center gap-4 text-xs">
                <div className="flex items-center gap-2 text-green-500">
                  <span>🎁</span>
                  <span>Acesso imediato</span>
                </div>
                <div className="flex items-center gap-2 text-green-500">
                  <span>💥</span>
                  <span>De R$ 297 Por 197</span>
                </div>
                <div className="flex items-center gap-2 text-green-500">
                  <span>📲</span>
                  <span>Experiencie direto do seu celular</span>
                </div>
                <div className="flex items-center gap-2 text-green-500">
                  <span>🚀</span>
                  <span>Comece hoje a economizar e lucrar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col px-6 py-8">
      <div className="w-full max-w-4xl mx-auto">
        <Logo className="mb-8" />
        <ProgressBar current={questionNumber} total={totalQuestions} className="mb-12" />

        <div className="space-y-8">
          <h2 className="text-white text-2xl md:text-3xl font-semibold text-center leading-tight font-serif">
            {question.title}
          </h2>

          <div className="space-y-4 max-w-2xl mx-auto">
            {question.options.map((option) => (
              <QuestionOption
                key={option.id}
                text={option.text}
                icon={option.icon}
                selected={selectedAnswers.includes(option.id)}
                onClick={() => handleOptionClick(option.id)}
              />
            ))}
          </div>

          {isMultiSelect && selectedAnswers.length > 0 && (
            <div className="flex justify-center mt-8">
              <Button
                onClick={handleNext}
                data-testid="button-next"
                className="bg-[#FFD700] hover:bg-[#FFD700]/90 text-black font-semibold text-lg px-12 py-4 rounded-xl uppercase min-h-[56px]"
              >
                Continuar
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
