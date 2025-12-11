import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Terminal, Code2, Bug, Zap } from "lucide-react";
import { UserInfo } from "@/types/quiz";
import { saveSession, generateSessionId } from "@/lib/storage";
import { getShuffledQuestionsWithMapping } from "@/data/questions";
import { toast } from "@/hooks/use-toast";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UserInfo>({
    name: "",
    regNo: "",
    department: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.regNo.trim() || !formData.department.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate brief loading for UX
    await new Promise(resolve => setTimeout(resolve, 500));

    const { questions, correctAnswers } = getShuffledQuestionsWithMapping();
    
    const session = {
      sessionId: generateSessionId(),
      user: formData,
      startedAt: new Date().toISOString(),
      currentQuestionIndex: 0,
      answers: [],
      isCompleted: false,
      questions,
      correctAnswers: Array.from(correctAnswers.entries()),
    };

    saveSession(session as any);
    
    toast({
      title: "Welcome to MSC Quiz!",
      description: "Your quiz is starting now. Good luck!",
    });

    navigate("/quiz");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Scan lines effect */}
      <div className="fixed inset-0 scan-line opacity-50 pointer-events-none" />

      <Card className="w-full max-w-md relative z-10 border-primary/20 glow-border bg-card/80 backdrop-blur-sm animate-scale-in">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center mb-2">
            <div className="relative">
              <Terminal className="w-16 h-16 text-primary animate-pulse-glow" />
              <Bug className="w-6 h-6 text-terminal-amber absolute -top-1 -right-1" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold terminal-text">
            MSC Quiz
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            <span className="font-mono text-sm">
              <span className="text-primary">$</span> Find the bugs. Beat the clock.
            </span>
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-mono text-sm text-muted-foreground">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-secondary/50 border-border focus:border-primary focus:ring-primary/20"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="regNo" className="font-mono text-sm text-muted-foreground">
                Registration Number
              </Label>
              <Input
                id="regNo"
                type="text"
                placeholder="MSC2024001"
                value={formData.regNo}
                onChange={(e) => setFormData({ ...formData, regNo: e.target.value })}
                className="bg-secondary/50 border-border focus:border-primary focus:ring-primary/20"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="department" className="font-mono text-sm text-muted-foreground">
                Department
              </Label>
              <Input
                id="department"
                type="text"
                placeholder="Computer Science"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="bg-secondary/50 border-border focus:border-primary focus:ring-primary/20"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full mt-6 h-12 text-lg font-mono bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5 animate-pulse" />
                  Initializing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Code2 className="w-5 h-5" />
                  Start Quiz
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1">
                <span className="text-primary">10</span> Questions
              </span>
              <span className="flex items-center gap-1">
                <span className="text-terminal-amber">60s</span> Per Question
              </span>
              <span className="flex items-center gap-1">
                <span className="text-destructive">No</span> Going Back
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
