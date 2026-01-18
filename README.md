# Schnorr Zero-Knowledge Proof (ZKP)

Overview

This project is an interactive demonstration of the Schnorr Zero-Knowledge Proof protocol, illustrating how a prover can convince a verifier that they know a secret without revealing the secret itself.

The system is implemented using a backend-driven cryptographic architecture, where all cryptographic computations are performed server-side, and the frontend is responsible only for orchestration and visualization. This design preserves the zero-knowledge property and aligns with real-world cryptographic system practices.

Zero-Knowledge Proof Background

A Zero-Knowledge Proof allows one party (the prover) to prove knowledge of a secret to another party (the verifier) without disclosing any information about the secret.

In the Schnorr identification protocol, the verifier checks the congruence:

g^s ≡ t · y^c  (mod p)

If the equation holds, the verifier accepts the proof, even though the secret key remains unknown to them.

System Architecture

This project follows Option B: Backend-Driven Zero-Knowledge Proofs, which is the correct architectural approach for cryptographic systems.

Backend (Python / FastAPI)

Stores the secret key

Generates the commitment, challenge, and response

Verifies the Schnorr proof

Exposes protocol steps through REST API endpoints

Frontend (React + TypeScript)

Controls protocol flow through user interaction

Displays intermediate and final protocol values

Does not perform cryptographic computation

Never accesses the secret key

Frontend (React) → Backend (FastAPI) → Cryptographic Logic

Project Structure
backend/
├── api.py          # FastAPI endpoints for protocol orchestration
├── parameters.py   # Public parameters (p, g)
├── prover.py       # Prover logic (secret key stored here)
├── verifier.py     # Verifier logic (challenge and verification)

frontend/
├── src/
│   ├── pages/
│   │   └── Index.tsx              # Main protocol flow UI
│   ├── components/zkp/            # ZKP-specific UI components
│   └── lib/zkp.ts                 # Frontend API client

Protocol Flow

Commitment
The backend generates a random nonce and computes the commitment value.

Challenge
The backend derives the challenge using the Fiat–Shamir heuristic.

Response
The backend computes the response using the secret key.

Verification
The backend verifies the Schnorr equation and returns the result.

Each step is initiated from the frontend and visualized in sequence.

How to Run the Project
Start the Backend
cd backend
python -m uvicorn api:app --reload

Access the API documentation at:

<http://localhost:8000/docs>

Start the Frontend
cd frontend
npm install
npm run dev

Open the application at:

<http://localhost:8080>

Cryptographic Properties Demonstrated

Zero-Knowledge: The secret key never leaves the backend

Soundness: Incorrect responses fail verification

Completeness: A valid prover always succeeds

Non-Interactive ZKP: Fiat–Shamir heuristic is used

Security Considerations

Backend state is maintained in memory for demonstration purposes

For production systems, session-based or persistent storage should be used

This project is intended for educational and academic demonstration

Significance of This Implementation

Many instructional ZKP implementations incorrectly perform cryptographic operations on the client side. This project avoids that pitfall by maintaining strict separation between cryptographic logic and user interface, making it suitable for academic evaluation and practical learning.
