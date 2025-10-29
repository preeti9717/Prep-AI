import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { generateHint, generateExplanation, provideFeedback } from "./gemini";
import { seedDatabase } from "./seed";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Question routes
  app.get('/api/questions', isAuthenticated, async (req, res) => {
    try {
      const questions = await storage.getAllQuestions();
      res.json(questions);
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.get('/api/questions/:id', isAuthenticated, async (req, res) => {
    try {
      const question = await storage.getQuestion(req.params.id);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }
      res.json(question);
    } catch (error) {
      console.error("Error fetching question:", error);
      res.status(500).json({ message: "Failed to fetch question" });
    }
  });

  // Progress routes
  app.get('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.get('/api/progress/:questionId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getQuestionProgress(userId, req.params.questionId);
      res.json(progress || null);
    } catch (error) {
      console.error("Error fetching question progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.post('/api/progress/submit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { questionId, userAnswer } = req.body;

      if (!questionId || !userAnswer) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      // Mark question as complete
      await storage.markQuestionComplete(userId, questionId, userAnswer);

      // Update streak
      const user = await storage.getUser(userId);
      if (user) {
        await updateStreak(userId, user);
      }

      res.json({ message: "Answer submitted successfully" });
    } catch (error) {
      console.error("Error submitting answer:", error);
      res.status(500).json({ message: "Failed to submit answer" });
    }
  });

  // AI assistance routes
  app.post('/api/ai/hint', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { questionId } = req.body;

      if (!questionId) {
        return res.status(400).json({ message: "Missing questionId" });
      }

      const question = await storage.getQuestion(questionId);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }

      // Generate AI hint
      const hint = await generateHint(question.title, question.description);

      // Increment hint usage
      await storage.incrementHintUsage(userId, questionId);

      res.json({ hint });
    } catch (error) {
      console.error("Error generating hint:", error);
      res.status(500).json({ message: "Failed to generate hint" });
    }
  });

  app.post('/api/ai/explanation', isAuthenticated, async (req: any, res) => {
    try {
      const { questionId } = req.body;

      if (!questionId) {
        return res.status(400).json({ message: "Missing questionId" });
      }

      const question = await storage.getQuestion(questionId);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }

      // Generate AI explanation
      const explanation = await generateExplanation(
        question.title,
        question.description,
        question.solution
      );

      res.json({ explanation });
    } catch (error) {
      console.error("Error generating explanation:", error);
      res.status(500).json({ message: "Failed to generate explanation" });
    }
  });

  app.post('/api/ai/feedback', isAuthenticated, async (req: any, res) => {
    try {
      const { questionId, userAnswer } = req.body;

      if (!questionId || !userAnswer) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const question = await storage.getQuestion(questionId);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }

      // Generate AI feedback
      const feedback = await provideFeedback(
        question.title,
        question.description,
        userAnswer
      );

      res.json({ feedback });
    } catch (error) {
      console.error("Error generating feedback:", error);
      res.status(500).json({ message: "Failed to generate feedback" });
    }
  });

  // User preferences routes
  app.patch('/api/user/theme', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { theme } = req.body;

      if (!theme) {
        return res.status(400).json({ message: "Missing theme" });
      }

      await storage.updateUserTheme(userId, theme);
      res.json({ message: "Theme updated successfully" });
    } catch (error) {
      console.error("Error updating theme:", error);
      res.status(500).json({ message: "Failed to update theme" });
    }
  });

  // Seed route - only for development
  app.post('/api/seed', async (req, res) => {
    try {
      await seedDatabase();
      res.json({ message: "Database seeded successfully" });
    } catch (error) {
      console.error("Error seeding database:", error);
      res.status(500).json({ message: "Failed to seed database" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to update streak
async function updateStreak(userId: string, user: any) {
  const now = new Date();
  const lastActivity = user.lastActivityDate ? new Date(user.lastActivityDate) : null;
  
  let currentStreak = user.currentStreak || 0;
  let bestStreak = user.bestStreak || 0;

  if (!lastActivity) {
    // First activity
    currentStreak = 1;
    bestStreak = Math.max(bestStreak, 1);
  } else {
    const daysSinceLastActivity = Math.floor(
      (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceLastActivity === 0) {
      // Same day, maintain streak
      // No change
    } else if (daysSinceLastActivity === 1) {
      // Next day, increment streak
      currentStreak += 1;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      // Streak broken
      currentStreak = 1;
    }
  }

  await storage.updateUserStreak(userId, currentStreak, bestStreak);
}
