import { Shield, Hash } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CryptoValue } from "./CryptoValue";
import { cn } from "@/lib/utils";

interface VerifierSectionProps {
  challenge: bigint | null;
  onGenerateChallenge: () => void;
  canGenerateChallenge: boolean;
  isActive: boolean;
}

export function VerifierSection({
  challenge,
  onGenerateChallenge,
  canGenerateChallenge,
  isActive,
}: VerifierSectionProps) {
  return (
    <Card className={cn(
      "transition-all duration-300",
      isActive && "ring-2 ring-primary glow-primary"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Shield className="w-5 h-5 text-primary" />
          Verifier
        </CardTitle>
        <CardDescription>
          Generates challenge using Fiat-Shamir heuristic
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 rounded-lg bg-secondary/30 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Hash className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Fiat-Shamir Transform</span>
          </div>
          <p className="text-xs text-muted-foreground">
            The challenge is computed as SHA-256(g || y || t) mod p. This makes the proof non-interactive 
            and ensures the prover cannot predict the challenge before committing.
          </p>
        </div>

        <Button
          onClick={onGenerateChallenge}
          disabled={!canGenerateChallenge}
          className="w-full"
        >
          <Hash className="w-4 h-4 mr-2" />
          Generate Challenge
        </Button>

        <CryptoValue
          label="Challenge (c)"
          value={challenge?.toString() ?? null}
          tooltip="c = SHA-256(g || y || t) mod p. A cryptographic hash ensures the challenge is unpredictable and tied to the commitment."
        />
      </CardContent>
    </Card>
  );
}
