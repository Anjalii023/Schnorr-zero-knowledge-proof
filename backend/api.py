# api.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random

from parameters import p, g
from prover import y, generate_response
from verifier import generate_challenge, verify_proof

app = FastAPI()

# Allow React to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory protocol state (demo only)
state = {}

@app.get("/params")
def get_params():
    return {
        "p": str(p),
        "g": str(g),
        "y": str(y)
    }

@app.post("/commit")
def commit():
    r = random.randint(1, p - 2)
    t = pow(g, r, p)

    state["r"] = r
    state["t"] = t

    return {"t": str(t)}

@app.post("/challenge")
def challenge():
    t = state["t"]
    c = generate_challenge(y, t)

    state["c"] = c
    return {"c": str(c)}

@app.post("/response")
def response():
    r = state["r"]
    c = state["c"]
    s = generate_response(r, c)

    state["s"] = s
    return {"s": str(s)}

@app.post("/verify")
def verify():
    t = state["t"]
    s = state["s"]
    c = state["c"]

    is_valid, lhs, rhs = verify_proof(t, s, y, c)

    return {
        "isValid": is_valid,
        "lhs": str(lhs),
        "rhs": str(rhs)
    }
