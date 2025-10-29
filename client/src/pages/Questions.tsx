import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Search, 
  CheckCircle2,
  Circle,
  Code2,
  Brain
} from "lucide-react";
import type { Question, UserProgress } from "@shared/schema";

const DIFFICULTY_COLORS = {
  Easy: "bg-success/10 text-success border-success/20",
  Medium: "bg-warning/10 text-warning border-warning/20",
  Hard: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function Questions() {
  const { toast } = useToast();
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const searchParams = useSearch();
  const urlParams = new URLSearchParams(searchParams);
  const typeFilter = urlParams.get("type");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string>(typeFilter || "all");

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

  const { data: questions, isLoading: questionsLoading } = useQuery<Question[]>({
    queryKey: ["/api/questions"],
    enabled: isAuthenticated,
  });

  const { data: progressData } = useQuery<UserProgress[]>({
    queryKey: ["/api/progress"],
    enabled: isAuthenticated,
  });

  if (authLoading || questionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading questions...</p>
        </div>
      </div>
    );
  }

  // Get unique topics and difficulties
  const allTopics = [...new Set(questions?.map(q => q.topic) || [])];
  const allDifficulties = ["Easy", "Medium", "Hard"];

  // Filter questions
  const filteredQuestions = questions?.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopics = selectedTopics.length === 0 || selectedTopics.includes(q.topic);
    const matchesDifficulty = selectedDifficulties.length === 0 || selectedDifficulties.includes(q.difficulty);
    const matchesType = selectedType === "all" || q.type === selectedType;
    
    return matchesSearch && matchesTopics && matchesDifficulty && matchesType;
  }) || [];

  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties(prev => 
      prev.includes(difficulty) ? prev.filter(d => d !== difficulty) : [...prev, difficulty]
    );
  };

  const getQuestionStatus = (questionId: string) => {
    return progressData?.find(p => p.questionId === questionId)?.completed || false;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar Filters */}
        <aside className="w-64 border-r bg-card min-h-screen p-4 sticky top-0 overflow-y-auto hidden lg:block">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          
          {/* Type Filter */}
          <div className="mb-6">
            <Label className="text-sm font-medium mb-2 block">Type</Label>
            <div className="space-y-2">
              <Button
                variant={selectedType === "all" ? "default" : "outline"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setSelectedType("all")}
                data-testid="filter-type-all"
              >
                All Questions
              </Button>
              <Button
                variant={selectedType === "dsa" ? "default" : "outline"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setSelectedType("dsa")}
                data-testid="filter-type-dsa"
              >
                <Code2 className="w-4 h-4 mr-2" />
                DSA
              </Button>
              <Button
                variant={selectedType === "aptitude" ? "default" : "outline"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setSelectedType("aptitude")}
                data-testid="filter-type-aptitude"
              >
                <Brain className="w-4 h-4 mr-2" />
                Aptitude
              </Button>
            </div>
          </div>

          {/* Difficulty Filter */}
          <div className="mb-6">
            <Label className="text-sm font-medium mb-2 block">Difficulty</Label>
            <div className="space-y-2">
              {allDifficulties.map(difficulty => (
                <div key={difficulty} className="flex items-center space-x-2">
                  <Checkbox
                    id={`diff-${difficulty}`}
                    checked={selectedDifficulties.includes(difficulty)}
                    onCheckedChange={() => toggleDifficulty(difficulty)}
                    data-testid={`checkbox-difficulty-${difficulty.toLowerCase()}`}
                  />
                  <Label htmlFor={`diff-${difficulty}`} className="text-sm cursor-pointer">
                    {difficulty}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Topic Filter */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Topics</Label>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {allTopics.map(topic => (
                <div key={topic} className="flex items-center space-x-2">
                  <Checkbox
                    id={`topic-${topic}`}
                    checked={selectedTopics.includes(topic)}
                    onCheckedChange={() => toggleTopic(topic)}
                    data-testid={`checkbox-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <Label htmlFor={`topic-${topic}`} className="text-sm cursor-pointer">
                    {topic}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Question Bank</h1>
            <p className="text-muted-foreground">
              {filteredQuestions.length} questions available
            </p>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search questions..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {filteredQuestions.map((question) => {
              const isCompleted = getQuestionStatus(question.id);
              
              return (
                <Card
                  key={question.id}
                  className="p-6 hover-elevate cursor-pointer transition-all"
                  onClick={() => setLocation(`/question/${question.id}`)}
                  data-testid={`card-question-${question.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-success" data-testid={`icon-completed-${question.id}`} />
                      ) : (
                        <Circle className="w-5 h-5 text-muted-foreground" data-testid={`icon-pending-${question.id}`} />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-lg font-semibold line-clamp-1">
                          {question.title}
                        </h3>
                        <Badge 
                          className={DIFFICULTY_COLORS[question.difficulty as keyof typeof DIFFICULTY_COLORS]}
                          data-testid={`badge-difficulty-${question.id}`}
                        >
                          {question.difficulty}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {question.description}
                      </p>
                      
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary" data-testid={`badge-topic-${question.id}`}>
                          {question.topic}
                        </Badge>
                        <Badge variant="outline" data-testid={`badge-type-${question.id}`}>
                          {question.type === 'dsa' ? (
                            <><Code2 className="w-3 h-3 mr-1" /> DSA</>
                          ) : (
                            <><Brain className="w-3 h-3 mr-1" /> Aptitude</>
                          )}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}

            {filteredQuestions.length === 0 && (
              <Card className="p-12 text-center">
                <div className="text-muted-foreground">
                  <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No questions found</p>
                  <p className="text-sm">Try adjusting your filters or search query</p>
                </div>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
