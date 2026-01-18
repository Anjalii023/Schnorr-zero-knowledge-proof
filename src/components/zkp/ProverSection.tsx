import { UserCircle, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CryptoValue } from "./CryptoValue";
import { cn } from "@/lib/utils";

interface ProverSectionProps {
  secretKey: bigint | null;
  nonce: bigint | null;
  commitment: bigint | null;
  response: bigint | null;
  onGenerateCommitment: () => void;
  onGenerateResponse: () => void;
  canGenerateCommitment: boolean;
  canGenerateResponse: boolean;
  isActive: boolean;
}

export function ProverSection({
  secretKey,
  nonce,
  commitment,
  response,
  onGenerateCommitment,
  onGenerateResponse,
  canGenerateCommitment,
  canGenerateResponse,
  isActive,
}: ProverSectionProps) {
  return (
    <Card className={cn(
      "transition-all duration-300",
      isActive && "ring-2 ring-accent glow-accent"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <UserCircle className="w-5 h-5 text-accent" />
          Prover
        </CardTitle>
        <CardDescription>
          Proves knowledge of secret x without revealing it
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <CryptoValue
          label="Secret Key (x)"
          value={secretKey?.toString() ?? null}
          tooltip="The prover's secret key. This value is NEVER shared with the verifier. The entire proof system ensures this remains private."
          isSecret
        />
        
        <div className="border-t border-border pt-4">
          <Button
            onClick={onGenerateCommitment}
            disabled={!canGenerateCommitment}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Commitment
          </Button>
        </div>

        <CryptoValue
          label="Random Nonce (r)"
          value={nonce?.toString() ?? null}
          tooltip="A random value chosen by the prover for this proof. Like the secret key, this is kept private."
          isSecret
        />
        
        <CryptoValue
          label="Commitment (t)"
          value={commitment?.toString() ?? null}
          tooltip="t = g^r mod p. This is sent to the verifier first, before the challenge is known. It 'commits' the prover to their random value r."
        />

        {commitment && (
          <div className="border-t border-border pt-4">
            <Button
              onClick={onGenerateResponse}
              disabled={!canGenerateResponse}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Response
            </Button>
          </div>
        )}

        {response !== null && (
          <CryptoValue
            label="Response (s)"
            value={response?.toString() ?? null}
            tooltip="s = (r + c × x) mod (p-1). This combines the random nonce, challenge, and secret key. The verifier can check this without learning x."
          />
        )}
      </CardContent>
    </Card>
  );
}
