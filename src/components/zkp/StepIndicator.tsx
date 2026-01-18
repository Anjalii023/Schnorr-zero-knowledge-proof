import { cn } from "@/lib/utils";
import { Check, Lock, Key, Shield, CheckCircle } from "lucide-react";

export type Step = 'idle' | 'commitment' | 'challenge' | 'response' | 'verification';

interface StepIndicatorProps {
  currentStep: Step;
}

const steps = [
  { id: 'commitment', label: 'Commitment', icon: Lock, description: 'Prover commits to random value' },
  { id: 'challenge', label: 'Challenge', icon: Key, description: 'Verifier generates challenge' },
  { id: 'response', label: 'Response', icon: Shield, description: 'Prover computes response' },
  { id: 'verification', label: 'Verification', icon: CheckCircle, description: 'Verifier checks proof' },
] as const;

const stepOrder: Step[] = ['idle', 'commitment', 'challenge', 'response', 'verification'];

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const currentIndex = stepOrder.indexOf(currentStep);

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-secondary" />
        
        {/* Progress line */}
        <div 
          className="absolute top-6 left-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${Math.max(0, (currentIndex - 1) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const stepIndex = stepOrder.indexOf(step.id as Step);
          const isCompleted = currentIndex > stepIndex;
          const isActive = currentIndex === stepIndex;
          const isPending = currentIndex < stepIndex;
          const Icon = step.icon;

          return (
            <div key={step.id} className="flex flex-col items-center relative z-10">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  isCompleted && "bg-primary border-primary glow-primary",
                  isActive && "bg-accent border-accent glow-accent animate-pulse",
                  isPending && "bg-secondary border-secondary"
                )}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 text-primary-foreground" />
                ) : (
                  <Icon className={cn(
                    "w-5 h-5",
                    isActive ? "text-accent-foreground" : "text-muted-foreground"
                  )} />
                )}
              </div>
              <span className={cn(
                "mt-2 text-sm font-medium transition-colors",
                isActive ? "text-accent" : isCompleted ? "text-primary" : "text-muted-foreground"
              )}>
                {step.label}
              </span>
              <span className="text-xs text-muted-foreground mt-1 text-center max-w-[100px] hidden md:block">
                {step.description}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
