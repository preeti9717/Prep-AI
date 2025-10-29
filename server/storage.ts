import {
  users,
  questions,
  userProgress,
  type User,
  type UpsertUser,
  type Question,
  type InsertQuestion,
  type UserProgress,
  type InsertUserProgress,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User operations - Required for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStreak(userId: string, currentStreak: number, bestStreak: number): Promise<void>;
  updateUserTheme(userId: string, theme: string): Promise<void>;
  
  // Question operations
  getAllQuestions(): Promise<Question[]>;
  getQuestion(id: string): Promise<Question | undefined>;
  createQuestion(question: InsertQuestion): Promise<Question>;
  
  // User Progress operations
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getQuestionProgress(userId: string, questionId: string): Promise<UserProgress | undefined>;
  createOrUpdateProgress(progress: InsertUserProgress): Promise<UserProgress>;
  markQuestionComplete(userId: string, questionId: string, userAnswer: string): Promise<void>;
  incrementHintUsage(userId: string, questionId: string): Promise<void>;
  incrementAttempt(userId: string, questionId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStreak(userId: string, currentStreak: number, bestStreak: number): Promise<void> {
    await db
      .update(users)
      .set({
        currentStreak,
        bestStreak,
        lastActivityDate: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async updateUserTheme(userId: string, theme: string): Promise<void> {
    await db
      .update(users)
      .set({
        themePreference: theme,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  // Question operations
  async getAllQuestions(): Promise<Question[]> {
    return await db.select().from(questions).orderBy(desc(questions.createdAt));
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    const [question] = await db.select().from(questions).where(eq(questions.id, id));
    return question;
  }

  async createQuestion(questionData: InsertQuestion): Promise<Question> {
    const [question] = await db
      .insert(questions)
      .values(questionData)
      .returning();
    return question;
  }

  // User Progress operations
  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId));
  }

  async getQuestionProgress(userId: string, questionId: string): Promise<UserProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userProgress)
      .where(
        and(
          eq(userProgress.userId, userId),
          eq(userProgress.questionId, questionId)
        )
      );
    return progress;
  }

  async createOrUpdateProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getQuestionProgress(progressData.userId, progressData.questionId);
    
    if (existing) {
      const [updated] = await db
        .update(userProgress)
        .set({
          ...progressData,
          updatedAt: new Date(),
        })
        .where(eq(userProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(userProgress)
        .values(progressData)
        .returning();
      return created;
    }
  }

  async markQuestionComplete(userId: string, questionId: string, answer: string): Promise<void> {
    const existing = await this.getQuestionProgress(userId, questionId);
    
    if (existing) {
      await db
        .update(userProgress)
        .set({
          completed: true,
          completedAt: new Date(),
          userAnswer: answer,
          attempts: (existing.attempts || 0) + 1,
          updatedAt: new Date(),
        })
        .where(eq(userProgress.id, existing.id));
    } else {
      await db
        .insert(userProgress)
        .values({
          userId,
          questionId,
          completed: true,
          completedAt: new Date(),
          userAnswer: answer,
          attempts: 1,
        });
    }
  }

  async incrementHintUsage(userId: string, questionId: string): Promise<void> {
    const existing = await this.getQuestionProgress(userId, questionId);
    
    if (existing) {
      await db
        .update(userProgress)
        .set({
          hintsUsed: (existing.hintsUsed || 0) + 1,
          updatedAt: new Date(),
        })
        .where(eq(userProgress.id, existing.id));
    } else {
      await db
        .insert(userProgress)
        .values({
          userId,
          questionId,
          hintsUsed: 1,
        });
    }
  }

  async incrementAttempt(userId: string, questionId: string): Promise<void> {
    const existing = await this.getQuestionProgress(userId, questionId);
    
    if (existing) {
      await db
        .update(userProgress)
        .set({
          attempts: (existing.attempts || 0) + 1,
          lastAttemptDate: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(userProgress.id, existing.id));
    } else {
      await db
        .insert(userProgress)
        .values({
          userId,
          questionId,
          attempts: 1,
          lastAttemptDate: new Date(),
        });
    }
  }
}

export const storage = new DatabaseStorage();
