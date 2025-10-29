import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  ArrowLeft,
  Lightbulb,
  Send,
  CheckCircle2,
  Brain,
  Loader2
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Question, UserProgress } from "@shared/schema";

const DIFFICULTY_COLORS = {
  Easy: "bg-success/10 text-success border-success/20",
  Medium: "bg-warning/10 text-warning border-warning/20",
  Hard: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function QuestionView() {
  const params = useParams();
  const questionId = params.id as string;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  
  const [userAnswer, setUserAnswer] = useState("");
  const [showHints, setShowHints] = useState(false);
  const [aiHint, setAiHint] = useState<string>("");
  const [aiExplanation, setAiExplanation] = useState<string>("");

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

  const { data: question, isLoading: questionLoading } = useQuery<Question>({
    queryKey: ["/api/questions", questionId],
    enabled: isAuthenticated && !!questionId,
  });

  const { data: progress } = useQuery<UserProgress>({
    queryKey: ["/api/progress", questionId],
    enabled: isAuthenticated && !!questionId,
  });

  const hintMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/ai/hint`, { questionId });
    },
    onSuccess: (data: any) => {
      setAiHint(data.hint);
      setShowHints(true);
      queryClient.invalidateQueries({ queryKey: ["/api/progress", questionId] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to get hint. Please try again.",
        variant: "destructive",
      });
    },
  });

  const explanationMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/ai/explanation`, { questionId });
    },
    onSuccess: (data: any) => {
      setAiExplanation(data.explanation);
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to get explanation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const submitMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/progress/submit`, {
        questionId,
        userAnswer,
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your answer has been submitted.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress", questionId] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to submit answer. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (authLoading || questionLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading question...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 text-center">
          <p className="text-lg font-medium mb-2">Question not found</p>
          <Button onClick={() => setLocation("/questions")} data-testid="button-back-to-questions">
            Back to Questions
          </Button>
        </Card>
      </div>
    );
  }

  const examples = question.examples ? JSON.parse(question.examples) : [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/questions")}
              data-testid="button-back"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">{question.title}</h1>
              <div className="flex items-center gap-2">
                <Badge 
                  className={DIFFICULTY_COLORS[question.difficulty as keyof typeof DIFFICULTY_COLORS]}
                  data-testid="badge-difficulty"
                >
                  {question.difficulty}
                </Badge>
                <Badge variant="secondary" data-testid="badge-topic">
                  {question.topic}
                </Badge>
                {progress?.completed && (
                  <Badge className="bg-success/10 text-success border-success/20" data-testid="badge-completed">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Completed
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Problem Description */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Problem Description</h2>
              <p className="text-foreground whitespace-pre-wrap mb-6">
                {question.description}
              </p>

              {examples.length > 0 && (
                <>
                  <Separator className="my-6" />
                  <h3 className="text-lg font-semibold mb-4">Examples</h3>
                  <div className="space-y-4">
                    {examples.map((example: any, index: number) => (
                      <div key={index} className="bg-muted/50 p-4 rounded-lg">
                        <p className="text-sm font-medium mb-2">Example {index + 1}:</p>
                        <p className="text-sm"><span className="font-medium">Input:</span> {example.input}</p>
                        <p className="text-sm"><span className="font-medium">Output:</span> {example.output}</p>
                        {example.explanation && (
                          <p className="text-sm text-muted-foreground mt-2">
                            <span className="font-medium">Explanation:</span> {example.explanation}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {question.constraints && (
                <>
                  <Separator className="my-6" />
                  <h3 className="text-lg font-semibold mb-4">Constraints</h3>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {question.constraints}
                  </p>
                </>
              )}
            </Card>

            {/* AI Hints Section */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary" />
                  AI Assistance
                </h2>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => hintMutation.mutate()}
                  disabled={hintMutation.isPending}
                  className="w-full"
                  variant="outline"
                  data-testid="button-get-hint"
                >
                  {hintMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Getting Hint...
                    </>
                  ) : (
                    <>
                      <Lightbulb className="w-4 h-4 mr-2" />
                      Get AI Hint
                    </>
                  )}
                </Button>

                <Button
                  onClick={() => explanationMutation.mutate()}
                  disabled={explanationMutation.isPending}
                  className="w-full"
                  variant="outline"
                  data-testid="button-get-explanation"
                >
                  {explanationMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Get Full Explanation
                    </>
                  )}
                </Button>
              </div>

              {(showHints || aiHint || question.hints) && (
                <Accordion type="single" collapsible className="mt-6">
                  {aiHint && (
                    <AccordionItem value="ai-hint">
                      <AccordionTrigger>AI-Generated Hint</AccordionTrigger>
                      <AccordionContent>
                        <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                          <p className="text-sm whitespace-pre-wrap">{aiHint}</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  )}
                  
                  {question.hints?.map((hint, index) => (
                    <AccordionItem key={index} value={`hint-${index}`}>
                      <AccordionTrigger>Hint {index + 1}</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm">{hint}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}

              {aiExplanation && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-3">AI Explanation</h3>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm whitespace-pre-wrap">{aiExplanation}</p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Right Panel - Answer Input */}
          <div className="lg:sticky lg:top-8 h-fit">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Your Solution</h2>
              
              {question.type === "dsa" && question.starterCode && (
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Starter Code:</p>
                  <pre className="bg-muted/50 p-4 rounded-lg text-sm overflow-x-auto font-mono">
                    {question.starterCode}
                  </pre>
                </div>
              )}

              <div className="mb-4">
                <Textarea
                  placeholder={question.type === "dsa" 
                    ? "Write your code here..." 
                    : "Enter your answer here..."}
                  className="min-h-[400px] font-mono text-sm resize-none"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  data-testid="textarea-answer"
                />
              </div>

              <Button
                onClick={() => submitMutation.mutate()}
                disabled={submitMutation.isPending || !userAnswer.trim()}
                className="w-full"
                size="lg"
                data-testid="button-submit"
              >
                {submitMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Answer
                  </>
                )}
              </Button>

              {progress && (
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Attempts:</span>
                    <span className="font-medium">{progress.attempts || 0}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-muted-foreground">Hints Used:</span>
                    <span className="font-medium">{progress.hintsUsed || 0}</span>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
