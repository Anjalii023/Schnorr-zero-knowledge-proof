# prover.py

import random
from parameters import p, g

# Secret key (ONLY prover knows this)
x = random.randint(1, p - 2)

# Public key
y = pow(g, x, p)

def generate_response(r, c):
    """
    Computes s = (r + c*x) mod (p-1)
    """
    return (r + c * x) % (p - 1)
