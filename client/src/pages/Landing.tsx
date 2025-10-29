import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Code2, Brain, TrendingUp, Zap, BookOpen, Target } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function Landing() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-card/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Code2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Prep AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </Button>
            <Button asChild data-testid="button-login">
              <a href="/api/login">Sign In</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Master DSA & Aptitude with AI
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Practice systematically, get AI-powered hints, track your progress, and ace your interviews and exams with confidence.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" asChild data-testid="button-get-started">
              <a href="/api/login" className="px-8">Get Started Free</a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-learn-more">
              <a href="#features">Learn More</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Everything You Need to Succeed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover-elevate">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Hints</h3>
              <p className="text-muted-foreground">
                Get intelligent hints and step-by-step explanations powered by Google Gemini AI to guide your learning.
              </p>
            </Card>

            <Card className="p-6 hover-elevate">
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Curated Question Bank</h3>
              <p className="text-muted-foreground">
                Access hundreds of aptitude and DSA problems organized by difficulty and topic for systematic practice.
              </p>
            </Card>

            <Card className="p-6 hover-elevate">
              <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-warning" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-muted-foreground">
                Visualize your journey with detailed progress charts, completion rates, and topic-wise breakdowns.
              </p>
            </Card>

            <Card className="p-6 hover-elevate">
              <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-chart-3" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Daily Streaks</h3>
              <p className="text-muted-foreground">
                Build consistency with streak tracking. Practice daily and watch your streak counter grow.
              </p>
            </Card>

            <Card className="p-6 hover-elevate">
              <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-4">
                <Code2 className="w-6 h-6 text-chart-4" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Interactive Code Editor</h3>
              <p className="text-muted-foreground">
                Write and test your solutions with a built-in code editor for DSA problems.
              </p>
            </Card>

            <Card className="p-6 hover-elevate">
              <div className="w-12 h-12 rounded-lg bg-chart-5/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-chart-5" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Difficulty Levels</h3>
              <p className="text-muted-foreground">
                Practice questions from Easy to Hard, gradually building your problem-solving skills.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-12 bg-gradient-to-br from-primary/5 to-chart-2/5 border-primary/20">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of learners mastering DSA and aptitude with AI-powered assistance.
            </p>
            <Button size="lg" asChild data-testid="button-cta-start">
              <a href="/api/login" className="px-8">Start Learning Now</a>
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 border-t">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Prep AI. Empowering learners with AI-driven education.</p>
        </div>
      </footer>
    </div>
  );
}
