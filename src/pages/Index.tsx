import { useState, useCallback } from "react";
import { RotateCcw, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StepIndicator, Step } from "@/components/zkp/StepIndicator";
import { ParametersPanel } from "@/components/zkp/ParametersPanel";
import { ProverSection } from "@/components/zkp/ProverSection";
import { VerifierSection } from "@/components/zkp/VerifierSection";
import { VerificationResult } from "@/components/zkp/VerificationResult";
import { ExplanationModal } from "@/components/zkp/ExplanationModal";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

import {
  generateCommitment,
  generateChallenge,
  generateResponse,
  verifyProof,
} from "@/lib/zkp";

const Index = () => {
  // Protocol step
  const [step, setStep] = useState<Step>("idle");

  // Public protocol values (from backend)
  const [commitment, setCommitment] = useState<bigint | null>(null);
  const [challenge, setChallenge] = useState<bigint | null>(null);
  const [response, setResponse] = useState<bigint | null>(null);

  // Verification results
  const [lhs, setLhs] = useState<bigint | null>(null);
  const [rhs, setRhs] = useState<bigint | null>(null);
  const [isValid, setIsValid] = useState<boolean | null>(null);

  /* =======================
     STEP 1 — Commitment
     ======================= */
  const handleGenerateCommitment = useCallback(async () => {
    const { t } = await generateCommitment();

    setCommitment(t);
    setChallenge(null);
    setResponse(null);
    setLhs(null);
    setRhs(null);
    setIsValid(null);

    setStep("commitment");
  }, []);

  /* =======================
     STEP 2 — Challenge
     ======================= */
  const handleGenerateChallenge = useCallback(async () => {
    if (!commitment) return;

    const c = await generateChallenge(BigInt(0), commitment);
    setChallenge(c);
    setStep("challenge");
  }, [commitment]);

  /* =======================
     STEP 3 — Response
     ======================= */
  const handleGenerateResponse = useCallback(async () => {
    const s = await generateResponse();
    setResponse(s);
    setStep("response");
  }, []);

  /* =======================
     STEP 4 — Verification
     ======================= */
  const handleVerify = useCallback(async () => {
    const result = await verifyProof();

    setLhs(result.lhs);
    setRhs(result.rhs);
    setIsValid(result.isValid);
    setStep("verification");
  }, []);

  /* =======================
     Reset protocol
     ======================= */
  const handleReset = useCallback(() => {
    setStep("idle");
    setCommitment(null);
    setChallenge(null);
    setResponse(null);
    setLhs(null);
    setRhs(null);
    setIsValid(null);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                <Fingerprint className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Schnorr Zero Knowledge Proof
                </h1>
                <p className="text-sm text-muted-foreground">
                  Prove knowledge of a secret without revealing it
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeSwitcher />
              <ExplanationModal />
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <StepIndicator currentStep={step} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* Left */}
          <div className="space-y-6">
            <ParametersPanel publicKey={null} />

            <ProverSection
              secretKey={null}
              nonce={null}
              commitment={commitment}
              response={response}
              onGenerateCommitment={handleGenerateCommitment}
              onGenerateResponse={handleGenerateResponse}
              canGenerateCommitment={step === "idle"}
              canGenerateResponse={step === "challenge"}
              isActive={step === "commitment" || step === "response"}
            />
          </div>

          {/* Right */}
          <div className="space-y-6">
            <VerifierSection
              challenge={challenge}
              onGenerateChallenge={handleGenerateChallenge}
              canGenerateChallenge={step === "commitment"}
              isActive={step === "challenge"}
            />

            <VerificationResult
              lhs={lhs}
              rhs={rhs}
              isValid={isValid}
              onVerify={handleVerify}
              canVerify={!!response && isValid === null}
            />
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            This demonstration implements the Schnorr identification protocol
            using the Fiat-Shamir heuristic to make it non-interactive.
          </p>
          <p className="mt-1">
            All cryptographic operations are performed server-side using Python.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
