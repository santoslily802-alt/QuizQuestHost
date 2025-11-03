import { type User, type InsertUser, type Question, type InsertQuestion, type Session, type InsertSession, type Response, type InsertResponse } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllQuestions(): Promise<Question[]>;
  getQuestion(id: string): Promise<Question | undefined>;
  createQuestion(question: InsertQuestion): Promise<Question>;
  updateQuestion(id: string, question: Partial<InsertQuestion>): Promise<Question | undefined>;
  deleteQuestion(id: string): Promise<boolean>;
  
  createSession(session: InsertSession): Promise<Session>;
  getSession(id: string): Promise<Session | undefined>;
  updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined>;
  getAllSessions(): Promise<Session[]>;
  
  createResponse(response: InsertResponse): Promise<Response>;
  getResponsesBySession(sessionId: string): Promise<Response[]>;
  getAllResponses(): Promise<Response[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private questions: Map<string, Question>;
  private sessions: Map<string, Session>;
  private responses: Map<string, Response>;

  constructor() {
    this.users = new Map();
    this.questions = new Map();
    this.sessions = new Map();
    this.responses = new Map();
    
    this.seedQuestions();
  }

  private seedQuestions() {
    const defaultQuestions: Array<Omit<Question, 'id'>> = [
      {
        order: 1,
        title: "De quem você comprava perfumes importados até este momento?",
        subtitle: null as string | null,
        options: [
          { id: "1", text: "Sites e lojas no Brasil", icon: "🏪" },
          { id: "2", text: "Comprava do Paraguai", icon: "🇵🇾" },
          { id: "3", text: "De um conhecido", icon: "👤" }
        ] as Array<{ id: string; text: string; icon?: string }>
      },
      {
        order: 2,
        title: "Você já cogitou revender perfumes importados e viver disso ou tá satisfeito como consumidor, mas tem interesse de comprar mais barato ?",
        subtitle: null as string | null,
        options: [
          { id: "1", text: "Já cogitei revender perfumes importados", icon: "💼" },
          { id: "2", text: "Pretendo apenas economizar em minhas compras pessoais", icon: "💰" }
        ] as Array<{ id: string; text: string; icon?: string }>
      },
      {
        order: 3,
        title: "O Naipers Club vai te oferecer:",
        subtitle: null as string | null,
        options: [
          { id: "1", text: "✅ até 70% de economia" },
          { id: "2", text: "✅ possibilidade de fazer até R$ 1.000,00 de renda extra" },
          { id: "3", text: "✅ Cota de compra de 5 perfumes por mês sem exigência de pedido mínimo" },
          { id: "4", text: "✅ Acesso a área de membros com aulas caso pense em algum momento começar a revender" }
        ] as Array<{ id: string; text: string; icon?: string }>
      },
      {
        order: 4,
        title: "Com base nas suas repostas, sua chance de poupar muita grana em suas compras pessoais e lucrar com perfumes importados é:",
        subtitle: "Alta! Você está literalmente pronto(a) para dar o próximo passo e se tornar um consumidor inteligente e destravar mais uma fonte de renda." as string | null,
        options: [
          { id: "1", text: "Maravilha, parece ser muito bom!", icon: "🎉" },
          { id: "2", text: "Me prova que vale a pena", icon: "🤔" }
        ] as Array<{ id: string; text: string; icon?: string }>
      },
      {
        order: 5,
        title: "Veja o que os membros do Club estão falando do NAIPER'S CLUB",
        subtitle: null as string | null,
        options: [
          { id: "1", text: "Também quero reduzir meus custos e começar a ganhar dinheiro com isso!", icon: "💸" },
          { id: "2", text: "Vou deixar passar essa chance…", icon: "😔" }
        ] as Array<{ id: string; text: string; icon?: string }>
      },
      {
        order: 6,
        title: "Veja a Transformação",
        subtitle: null as string | null,
        options: [] as Array<{ id: string; text: string; icon?: string }>
      }
    ];

    defaultQuestions.forEach(q => {
      const id = randomUUID();
      const question: Question = {
        id,
        ...q
      };
      this.questions.set(id, question);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllQuestions(): Promise<Question[]> {
    return Array.from(this.questions.values()).sort((a, b) => a.order - b.order);
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    return this.questions.get(id);
  }

  async createQuestion(question: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const newQuestion: Question = {
      ...question,
      id,
    };
    this.questions.set(id, newQuestion);
    return newQuestion;
  }

  async updateQuestion(id: string, updates: Partial<InsertQuestion>): Promise<Question | undefined> {
    const question = this.questions.get(id);
    if (!question) return undefined;
    
    const updated = { ...question, ...updates };
    this.questions.set(id, updated);
    return updated;
  }

  async deleteQuestion(id: string): Promise<boolean> {
    return this.questions.delete(id);
  }

  async createSession(session: InsertSession): Promise<Session> {
    const id = randomUUID();
    const newSession: Session = {
      id,
      startedAt: new Date(),
      completedAt: null,
      currentStep: session.currentStep ?? 0,
    };
    this.sessions.set(id, newSession);
    return newSession;
  }

  async getSession(id: string): Promise<Session | undefined> {
    return this.sessions.get(id);
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    
    const updated = { ...session, ...updates };
    this.sessions.set(id, updated);
    return updated;
  }

  async getAllSessions(): Promise<Session[]> {
    return Array.from(this.sessions.values());
  }

  async createResponse(response: InsertResponse): Promise<Response> {
    const id = randomUUID();
    const newResponse: Response = {
      ...response,
      id,
      answeredAt: new Date(),
    };
    this.responses.set(id, newResponse);
    return newResponse;
  }

  async getResponsesBySession(sessionId: string): Promise<Response[]> {
    return Array.from(this.responses.values()).filter(r => r.sessionId === sessionId);
  }

  async getAllResponses(): Promise<Response[]> {
    return Array.from(this.responses.values());
  }
}

async function createStorage(): Promise<IStorage> {
  if (process.env.MYSQL_URL) {
    console.log('🔄 Using MySQL storage (production mode)');
    try {
      const { MySQLStorage } = await import("./storage.mysql");
      return new MySQLStorage();
    } catch (error) {
      console.log('⚠️  MySQL module not found, falling back to in-memory storage');
      return new MemStorage();
    }
  } else {
    console.log('🔄 Using in-memory storage (development mode)');
    return new MemStorage();
  }
}

let storageInstance: IStorage | null = null;

export async function getStorage(): Promise<IStorage> {
  if (!storageInstance) {
    storageInstance = await createStorage();
  }
  return storageInstance;
}

export const storage = new MemStorage();
