# verifier.py

import hashlib
from parameters import p, g

def generate_challenge(y, t):
    """
    Fiat–Shamir heuristic:
    c = H(g || y || t)
    """
    data = f"{g}{y}{t}".encode()
    hash_hex = hashlib.sha256(data).hexdigest()
    return int(hash_hex, 16) % p

def verify_proof(t, s, y, c):
    """
    Checks: g^s ≡ t · y^c (mod p)
    """
    lhs = pow(g, s, p)
    rhs = (t * pow(y, c, p)) % p
    return lhs == rhs, lhs, rhs
