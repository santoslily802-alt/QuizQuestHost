import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { motion, AnimatePresence } from "framer-motion";
import WelcomePage from "./WelcomePage";
import QuestionPage from "./QuestionPage";
import type { Question, Session } from "@shared/schema";

export default function QuizFlow() {
  const [started, setStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const { data: questions, isLoading } = useQuery<Question[]>({
    queryKey: ["/api/questions"],
  });

  const createSessionMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/sessions", {
        method: "POST",
        body: JSON.stringify({ currentStep: 0 }),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: (data: Session) => {
      setSessionId(data.id);
    }
  });

  const updateSessionMutation = useMutation({
    mutationFn: async ({ sessionId, currentStep }: { sessionId: string; currentStep: number }) => {
      const response = await fetch(`/api/sessions/${sessionId}`, {
        method: "PATCH",
        body: JSON.stringify({ currentStep }),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    }
  });

  const completeSessionMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      const response = await fetch(`/api/sessions/${sessionId}`, {
        method: "PATCH",
        body: JSON.stringify({ 
          completedAt: new Date().toISOString(),
          currentStep: questions?.length || 5
        }),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/overview"] });
    }
  });

  const createResponseMutation = useMutation({
    mutationFn: async ({ sessionId, questionId, answer, timeSpent }: {
      sessionId: string;
      questionId: string;
      answer: string;
      timeSpent: number;
    }) => {
      const response = await fetch("/api/responses", {
        method: "POST",
        body: JSON.stringify({ sessionId, questionId, answer, timeSpent }),
        headers: { "Content-Type": "application/json" }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/responses"] });
    }
  });

  const handleStart = () => {
    setStarted(true);
    createSessionMutation.mutate();
  };

  const handleAnswer = async (answer: string, timeSpent: number) => {
    if (!questions || !sessionId) return;

    const currentQuestion = questions[currentQuestionIndex];
    
    await createResponseMutation.mutateAsync({
      sessionId,
      questionId: currentQuestion.id,
      answer,
      timeSpent
    });

    if (currentQuestionIndex < questions.length - 1) {
      const nextStep = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextStep);
      
      await updateSessionMutation.mutateAsync({
        sessionId,
        currentStep: nextStep
      });
    } else {
      await completeSessionMutation.mutateAsync(sessionId);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  if (!started) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <WelcomePage onStart={handleStart} />
      </motion.div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Nenhuma pergunta disponível</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentQuestionIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ 
          duration: 0.4, 
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <QuestionPage
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      </motion.div>
    </AnimatePresence>
  );
}
