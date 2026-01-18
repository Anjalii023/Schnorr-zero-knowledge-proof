import { CheckCircle2, XCircle, Calculator } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CryptoValue } from "./CryptoValue";
import { cn } from "@/lib/utils";

interface VerificationResultProps {
  lhs: bigint | null;
  rhs: bigint | null;
  isValid: boolean | null;
  onVerify: () => void;
  canVerify: boolean;
}

export function VerificationResult({
  lhs,
  rhs,
  isValid,
  onVerify,
  canVerify,
}: VerificationResultProps) {
  return (
    <Card className={cn(
      "transition-all duration-500",
      isValid === true && "ring-2 ring-green-500 glow-success",
      isValid === false && "ring-2 ring-destructive glow-destructive"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calculator className="w-5 h-5 text-primary" />
          Verification
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 rounded-lg bg-secondary/30 border border-border">
          <p className="text-sm text-muted-foreground mb-2">
            The verifier checks if:
          </p>
          <code className="text-sm text-primary font-mono">
            g<sup>s</sup> mod p = t × y<sup>c</sup> mod p
          </code>
        </div>

        <Button
          onClick={onVerify}
          disabled={!canVerify}
          className="w-full"
          variant={isValid === null ? "default" : isValid ? "default" : "destructive"}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" />
          Verify Proof
        </Button>

        {lhs !== null && (
          <>
            <CryptoValue
              label="Left Hand Side: g^s mod p"
              value={lhs.toString()}
              tooltip="Computed from the response s and public generator g"
            />
            <CryptoValue
              label="Right Hand Side: t × y^c mod p"
              value={rhs?.toString() ?? null}
              tooltip="Computed from commitment t, public key y, and challenge c"
            />

            <div className={cn(
              "p-6 rounded-xl flex flex-col items-center justify-center gap-3 transition-all duration-500",
              isValid ? "bg-green-500/10" : "bg-destructive/10"
            )}>
              {isValid ? (
                <>
                  <CheckCircle2 className="w-16 h-16 text-green-500 animate-pulse" />
                  <span className="text-2xl font-bold text-green-500">✅ Proof Accepted</span>
                  <p className="text-sm text-muted-foreground text-center">
                    The prover has successfully demonstrated knowledge of the secret key 
                    without revealing it!
                  </p>
                </>
              ) : (
                <>
                  <XCircle className="w-16 h-16 text-destructive animate-pulse" />
                  <span className="text-2xl font-bold text-destructive">❌ Proof Rejected</span>
                  <p className="text-sm text-muted-foreground text-center">
                    The proof is invalid. The prover may not know the secret key.
                  </p>
                </>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
