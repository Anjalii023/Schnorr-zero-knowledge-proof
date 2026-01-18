import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { HelpCircle, Lock, Key, Shield, CheckCircle } from "lucide-react";

export function ExplanationModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <HelpCircle className="w-4 h-4" />
          How it Works
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Schnorr Zero Knowledge Proof</DialogTitle>
          <DialogDescription>
            Prove you know a secret without revealing it
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          <section>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              What is a Zero Knowledge Proof?
            </h3>
            <p className="text-muted-foreground">
              A zero-knowledge proof (ZKP) allows one party (the Prover) to prove to another 
              party (the Verifier) that they know a secret value, without revealing any 
              information about the secret itself.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Key className="w-5 h-5 text-accent" />
              The Schnorr Protocol
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <p><strong className="text-foreground">Setup:</strong> The prover has a secret key <code className="text-primary">x</code> and 
              publishes their public key <code className="text-primary">y = g^x mod p</code>.</p>
              
              <p><strong className="text-foreground">1. Commitment:</strong> The prover picks a random 
              value <code className="text-primary">r</code> and sends <code className="text-primary">t = g^r mod p</code> to the verifier.</p>
              
              <p><strong className="text-foreground">2. Challenge:</strong> The verifier generates a 
              random challenge <code className="text-primary">c</code>. In the Fiat-Shamir variant, 
              this is computed as a hash: <code className="text-primary">c = H(g, y, t)</code>.</p>
              
              <p><strong className="text-foreground">3. Response:</strong> The prover 
              computes <code className="text-primary">s = r + c × x mod (p-1)</code> and sends it to the verifier.</p>
              
              <p><strong className="text-foreground">4. Verification:</strong> The verifier checks 
              if <code className="text-primary">g^s = t × y^c mod p</code>. If true, the proof is valid!</p>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Why is it Zero Knowledge?
            </h3>
            <p className="text-muted-foreground">
              The verifier learns nothing about <code className="text-primary">x</code> because:
            </p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground mt-2">
              <li>The commitment <code className="text-primary">t</code> is computed from a random value</li>
              <li>The response <code className="text-primary">s</code> combines the randomness with the secret</li>
              <li>Without knowing <code className="text-primary">r</code>, extracting <code className="text-primary">x</code> from <code className="text-primary">s</code> is computationally infeasible</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Real-World Applications
            </h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Digital signatures (Schnorr signatures in Bitcoin)</li>
              <li>Authentication systems</li>
              <li>Privacy-preserving identity verification</li>
              <li>Blockchain and cryptocurrency protocols</li>
            </ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
