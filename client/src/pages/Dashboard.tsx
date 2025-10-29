import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Target, 
  Award, 
  Flame, 
  BookOpen, 
  Code2,
  Brain,
  CheckCircle2 
} from "lucide-react";
import { Link } from "wouter";
import type { UserProgress, Question } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: progressData, isLoading: progressLoading } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress"],
    enabled: isAuthenticated,
  });

  const { data: questions, isLoading: questionsLoading } = useQuery<Question[]>({
    queryKey: ["/api/questions"],
    enabled: isAuthenticated,
  });

  if (authLoading || progressLoading || questionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    );
  }

  const totalQuestions = questions?.length || 0;
  const completedQuestions = progressData?.filter(p => p.completed).length || 0;
  const completionPercentage = totalQuestions > 0 ? Math.round((completedQuestions / totalQuestions) * 100) : 0;

  // Calculate topic-wise progress
  const topicProgress = questions?.reduce((acc, question) => {
    if (!acc[question.topic]) {
      acc[question.topic] = { total: 0, completed: 0 };
    }
    acc[question.topic].total++;
    
    const userProg = progressData?.find(p => p.questionId === question.id);
    if (userProg?.completed) {
      acc[question.topic].completed++;
    }
    return acc;
  }, {} as Record<string, { total: number; completed: number }>);

  const topicProgressArray = Object.entries(topicProgress || {}).map(([topic, data]) => ({
    topic,
    ...data,
    percentage: Math.round((data.completed / data.total) * 100),
  }));

  return (
    <div className="min-h-screen bg-background py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.firstName || user?.email?.split('@')[0] || 'there'}!
          </h1>
          <p className="text-muted-foreground">Track your progress and keep your streak alive</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Current Streak */}
          <Card className="p-6 hover-elevate" data-testid="card-streak">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                <Flame className="w-6 h-6 text-warning" />
              </div>
              <Badge variant="secondary" className="text-xs">Daily</Badge>
            </div>
            <div className="mb-1">
              <div className="text-3xl font-bold" data-testid="text-current-streak">
                {user?.currentStreak || 0}
              </div>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Best: {user?.bestStreak || 0} days
            </div>
          </Card>

          {/* Total Progress */}
          <Card className="p-6 hover-elevate" data-testid="card-total-progress">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <Badge variant="secondary" className="text-xs">Overall</Badge>
            </div>
            <div className="mb-1">
              <div className="text-3xl font-bold" data-testid="text-completion-percentage">
                {completionPercentage}%
              </div>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {completedQuestions} of {totalQuestions} questions
            </div>
          </Card>

          {/* Questions Solved */}
          <Card className="p-6 hover-elevate" data-testid="card-questions-solved">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-success" />
              </div>
              <Badge variant="secondary" className="text-xs">Total</Badge>
            </div>
            <div className="mb-1">
              <div className="text-3xl font-bold" data-testid="text-solved-count">
                {completedQuestions}
              </div>
              <p className="text-sm text-muted-foreground">Solved</p>
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Keep going!
            </div>
          </Card>

          {/* AI Hints Used */}
          <Card className="p-6 hover-elevate" data-testid="card-hints-used">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-chart-4" />
              </div>
              <Badge variant="secondary" className="text-xs">AI</Badge>
            </div>
            <div className="mb-1">
              <div className="text-3xl font-bold" data-testid="text-hints-count">
                {progressData?.reduce((sum, p) => sum + (p.hintsUsed || 0), 0) || 0}
              </div>
              <p className="text-sm text-muted-foreground">Hints Used</p>
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              AI-powered learning
            </div>
          </Card>
        </div>

        {/* Topic Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Topic Progress</h2>
              <BookOpen className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {topicProgressArray.slice(0, 5).map(({ topic, total, completed, percentage }) => (
                <div key={topic}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{topic}</span>
                    <span className="text-sm text-muted-foreground">
                      {completed}/{total}
                    </span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              ))}
              {topicProgressArray.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No progress yet. Start solving questions!
                </p>
              )}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Quick Actions</h2>
              <Award className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="space-y-3">
              <Button asChild className="w-full justify-start" size="lg" data-testid="button-practice-dsa">
                <Link href="/questions?type=dsa">
                  <Code2 className="w-5 h-5 mr-2" />
                  Practice DSA Problems
                </Link>
              </Button>
              <Button asChild className="w-full justify-start" size="lg" variant="outline" data-testid="button-practice-aptitude">
                <Link href="/questions?type=aptitude">
                  <Brain className="w-5 h-5 mr-2" />
                  Practice Aptitude
                </Link>
              </Button>
              <Button asChild className="w-full justify-start" size="lg" variant="outline" data-testid="button-view-all">
                <Link href="/questions">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  View All Questions
                </Link>
              </Button>
            </div>
          </Card>
        </div>

        {/* Motivational Message */}
        <Card className="p-6 bg-gradient-to-br from-primary/5 to-chart-2/5 border-primary/20">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">
              {completionPercentage === 0 && "Start Your Learning Journey Today!"}
              {completionPercentage > 0 && completionPercentage < 25 && "Great Start! Keep Building Momentum"}
              {completionPercentage >= 25 && completionPercentage < 50 && "You're Making Progress! Keep Going"}
              {completionPercentage >= 50 && completionPercentage < 75 && "Halfway There! Don't Stop Now"}
              {completionPercentage >= 75 && completionPercentage < 100 && "Almost There! Final Push"}
              {completionPercentage === 100 && "Congratulations! You've Completed All Questions"}
            </h3>
            <p className="text-muted-foreground">
              Consistency is key. Practice every day to maintain your streak and improve your skills.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
