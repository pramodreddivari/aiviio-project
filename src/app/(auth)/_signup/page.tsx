"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { signupContent } from "@/config/content";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowRight, Check, Code, Rocket, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "goal",
    question: "What brings you to Aiviio?",
    options: [
      { id: "placement", label: "Job Placement", icon: Rocket },
      { id: "upskill", label: "Upskilling", icon: Code },
      { id: "freelance", label: "Freelancing", icon: Sparkles },
    ],
  },
  {
    id: "level",
    question: "How much AI experience do you have?",
    options: [
      { id: "beginner", label: "Beginner", description: "I'm new to this" },
      { id: "intermediate", label: "Intermediate", description: "I've used ChatGPT/Copilot" },
      { id: "advanced", label: "Advanced", description: "I'm building with LLMs" },
    ],
  },
  {
    id: "language",
    question: "Preferred learning language?",
    options: [
      { id: "english", label: "English" },
      { id: "hindi", label: "Hindi (हिंदी)" },
      { id: "tamil", label: "Tamil (தமிழ்)" },
      { id: "telugu", label: "Telugu (తెలుగు)" },
    ],
  },
  {
    id: "account",
    question: "Create your account",
    isForm: true,
  }
];

export default function SignupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [accountData, setAccountData] = useState({ name: "", email: "", password: "" });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSelect = (optionId: string) => {
    const stepId = steps[currentStep].id;
    setSelections((prev) => ({ ...prev, [stepId]: optionId }));

    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep((prev) => prev + 1), 300);
    } else {
      finishOnboarding();
    }
  };

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    finishOnboarding();
  };

  const finishOnboarding = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      router.push("/student");
    }, 2500);
  };

  const step = steps[currentStep];

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Brand Logo */}
      <div className="relative z-10 mb-8">
        <Link href="/">
          <img
            src="/assets/images/common/logo.png"
            alt="Aiviio Logo"
            className="h-10 w-auto"
          />
        </Link>
      </div>

      <AnimatePresence mode="wait">
        {isAnalyzing ? (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center text-center space-y-6 max-w-md"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/50 blur-xl rounded-full animate-ping" />
              <div className="relative bg-card border border-primary/50 p-4 rounded-full">
                <Sparkles className="h-8 w-8 text-primary animate-spin" style={{ animationDuration: "3s" }} />
              </div>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">
              Building your personalized curriculum...
            </h2>
            <div className="w-full space-y-2">
              <div className="h-2 bg-secondary/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                />
              </div>
              <p className="text-sm text-muted-foreground">Adding multilingual support...</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md"
          >
            <div className="mb-8 flex justify-center gap-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    i <= currentStep ? "w-8 bg-primary" : "w-2 bg-muted"
                  )}
                />
              ))}
            </div>

            <Card className="glass-card border-0 backdrop-blur-2xl bg-card/30">
              <CardContent className="p-8 space-y-6">
                <h1 className="text-3xl font-bold text-foreground">{step.isForm ? signupContent.finalStep.heading : step.question}</h1>

                {step.isForm ? (
                  <form onSubmit={handleAccountSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        placeholder="John Doe"
                        className="bg-white/5 border-white/10"
                        value={accountData.name}
                        onChange={(e) => setAccountData({ ...accountData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input
                        type="email"
                        placeholder="name@example.com"
                        className="bg-white/5 border-white/10"
                        value={accountData.email}
                        onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        className="bg-white/5 border-white/10"
                        value={accountData.password}
                        onChange={(e) => setAccountData({ ...accountData, password: e.target.value })}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:opacity-90">
                      Create Account & Start Learning
                    </Button>
                  </form>
                ) : (
                  <div className="grid gap-3">
                    {step.options?.map((option) => {
                      const Icon = (option as any).icon;
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleSelect(option.id)}
                          className={cn(
                            "group relative flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200 border border-white/5 bg-white/5 hover:bg-primary/20 hover:border-primary/50",
                            selections[step.id] === option.id && "bg-primary/20 border-primary ring-1 ring-primary"
                          )}
                        >
                          {Icon && (
                            <div className="p-2 rounded-lg bg-background/50 group-hover:bg-primary/20 transition-colors">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="font-semibold text-lg">{option.label}</div>
                            {(option as any).description && (
                              <div className="text-sm text-muted-foreground group-hover:text-white/80 transition-colors">
                                {(option as any).description}
                              </div>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
