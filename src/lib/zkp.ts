const API = "http://localhost:8000";

/**
 * Fetch public parameters from backend
 * (p, g, y are public — safe to expose)
 */
export async function fetchParameters(): Promise<{
  p: bigint;
  g: bigint;
  y: bigint;
}> {
  const res = await fetch(`${API}/params`);
  const data = await res.json();

  return {
    p: BigInt(data.p),
    g: BigInt(data.g),
    y: BigInt(data.y),
  };
}

/**
 * Secret & public keys live ONLY on backend now
 * These exist only to keep UI logic intact
 */
export function generateSecretKey() {
  return null;
}

export function generatePublicKey() {
  return null;
}

/**
 * Commitment: backend generates (r, t)
 */
export async function generateCommitment(): Promise<{
  r: null;
  t: bigint;
}> {
  const res = await fetch(`${API}/commit`, { method: "POST" });
  const data = await res.json();

  return {
    r: null, // nonce stays backend-side
    t: BigInt(data.t),
  };
}

/**
 * Challenge: backend uses Fiat–Shamir
 */
export async function generateChallenge(
  _y: bigint,
  _t: bigint
): Promise<bigint> {
  const res = await fetch(`${API}/challenge`, { method: "POST" });
  const data = await res.json();
  return BigInt(data.c);
}

/**
 * Response: backend computes s
 */
export async function generateResponse(): Promise<bigint> {
  const res = await fetch(`${API}/response`, { method: "POST" });
  const data = await res.json();
  return BigInt(data.s);
}

/**
 * Verification: backend verifies proof
 */
export async function verifyProof(): Promise<{
  isValid: boolean;
  lhs: bigint;
  rhs: bigint;
}> {
  const res = await fetch(`${API}/verify`, { method: "POST" });
  const data = await res.json();

  return {
    isValid: data.isValid,
    lhs: BigInt(data.lhs),
    rhs: BigInt(data.rhs),
  };
}

/**
 * UI helper — formatting only (safe client-side)
 */
export function formatBigInt(value: bigint, maxLength: number = 20): string {
  const str = value.toString();
  if (str.length <= maxLength) return str;
  const half = Math.floor((maxLength - 3) / 2);
  return `${str.slice(0, half)}...${str.slice(-half)}`;
}
