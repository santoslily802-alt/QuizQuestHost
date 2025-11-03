import type { Express } from "express";
import { createServer, type Server } from "http";
import { getStorage } from "./storage";
import { insertQuestionSchema, insertSessionSchema, insertResponseSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.get("/api/questions", async (_req, res) => {
    const storage = await getStorage();
    const questions = await storage.getAllQuestions();
    res.json(questions);
  });

  app.get("/api/questions/:id", async (req, res) => {
    const storage = await getStorage();
    const question = await storage.getQuestion(req.params.id);
    if (!question) {
      return res.status(404).json({ error: "Question not found" });
    }
    res.json(question);
  });

  app.post("/api/questions", async (req, res) => {
    try {
      const storage = await getStorage();
      const validated = insertQuestionSchema.parse(req.body);
      const question = await storage.createQuestion(validated);
      res.status(201).json(question);
    } catch (error) {
      res.status(400).json({ error: "Invalid question data" });
    }
  });

  app.patch("/api/questions/:id", async (req, res) => {
    try {
      const storage = await getStorage();
      const question = await storage.updateQuestion(req.params.id, req.body);
      if (!question) {
        return res.status(404).json({ error: "Question not found" });
      }
      res.json(question);
    } catch (error) {
      res.status(400).json({ error: "Invalid question data" });
    }
  });

  app.delete("/api/questions/:id", async (req, res) => {
    const storage = await getStorage();
    const deleted = await storage.deleteQuestion(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Question not found" });
    }
    res.status(204).send();
  });

  app.post("/api/sessions", async (req, res) => {
    try {
      const storage = await getStorage();
      const validated = insertSessionSchema.parse(req.body);
      const session = await storage.createSession(validated);
      res.status(201).json(session);
    } catch (error) {
      res.status(400).json({ error: "Invalid session data" });
    }
  });

  app.get("/api/sessions/:id", async (req, res) => {
    const storage = await getStorage();
    const session = await storage.getSession(req.params.id);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }
    res.json(session);
  });

  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const storage = await getStorage();
      const session = await storage.updateSession(req.params.id, req.body);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Invalid session data" });
    }
  });

  app.get("/api/sessions", async (_req, res) => {
    const storage = await getStorage();
    const sessions = await storage.getAllSessions();
    res.json(sessions);
  });

  app.post("/api/responses", async (req, res) => {
    try {
      const storage = await getStorage();
      const validated = insertResponseSchema.parse(req.body);
      const response = await storage.createResponse(validated);
      res.status(201).json(response);
    } catch (error) {
      res.status(400).json({ error: "Invalid response data" });
    }
  });

  app.get("/api/responses/session/:sessionId", async (req, res) => {
    const storage = await getStorage();
    const responses = await storage.getResponsesBySession(req.params.sessionId);
    res.json(responses);
  });

  app.get("/api/responses", async (_req, res) => {
    const storage = await getStorage();
    const responses = await storage.getAllResponses();
    res.json(responses);
  });

  app.get("/api/analytics/overview", async (_req, res) => {
    const storage = await getStorage();
    const sessions = await storage.getAllSessions();
    const responses = await storage.getAllResponses();
    const questions = await storage.getAllQuestions();

    const totalSessions = sessions.length;
    const completedSessions = sessions.filter(s => s.completedAt !== null).length;
    const completionRate = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0;

    const avgTimePerSession = sessions
      .filter(s => s.completedAt !== null)
      .map(s => {
        const start = new Date(s.startedAt).getTime();
        const end = new Date(s.completedAt!).getTime();
        return (end - start) / 1000;
      })
      .reduce((sum, time, _, arr) => sum + time / arr.length, 0);

    const dropoffByStep = questions.map((q, index) => {
      const stepResponses = responses.filter(r => r.questionId === q.id).length;
      return {
        step: index + 1,
        count: stepResponses,
        percentage: totalSessions > 0 ? (stepResponses / totalSessions) * 100 : 0
      };
    });

    res.json({
      totalSessions,
      completedSessions,
      completionRate,
      avgTimePerSession,
      dropoffByStep,
      totalResponses: responses.length
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
