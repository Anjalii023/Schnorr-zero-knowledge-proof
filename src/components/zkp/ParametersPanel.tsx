import { Settings2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CryptoValue } from "./CryptoValue";
import { fetchParameters } from "@/lib/zkp";

interface ParametersPanelProps {
  publicKey: bigint | null; // kept for compatibility, backend is source of truth
}

export function ParametersPanel({ publicKey }: ParametersPanelProps) {
  const [p, setP] = useState<bigint | null>(null);
  const [g, setG] = useState<bigint | null>(null);
  const [y, setY] = useState<bigint | null>(null);

  useEffect(() => {
    fetchParameters()
      .then(({ p, g, y }) => {
        setP(p);
        setG(g);
        setY(y);
      })
      .catch((err) => {
        console.error("Failed to fetch public parameters:", err);
      });
  }, []);

  return (
    <Card className="gradient-border overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Settings2 className="w-5 h-5 text-primary" />
          Public Parameters
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <CryptoValue
          label="Prime (p)"
          value={p ? p.toString() : null}
          tooltip="A large prime number that defines the finite field for all calculations. All operations are performed modulo p."
        />

        <CryptoValue
          label="Generator (g)"
          value={g ? g.toString() : null}
          tooltip="A generator of the multiplicative group. Used as the base for all exponentiations."
        />

        <CryptoValue
          label="Public Key (y)"
          value={y ? y.toString() : null}
          tooltip="The prover's public key, computed as y = g^x mod p. Anyone can verify proofs using this value."
        />
      </CardContent>
    </Card>
  );
}
