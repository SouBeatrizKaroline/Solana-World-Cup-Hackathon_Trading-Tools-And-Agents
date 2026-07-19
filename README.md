# ⚽ GoalAgent AI

<p align="center">

# 🤖 Autonomous Sports Trading Agent powered by TxLINE & Solana

**Built during the Solana World Cup Hackathon 2026**

An autonomous sports trading platform that leverages **TxLINE's real-time FIFA World Cup data**, deterministic trading strategies, and **Solana** infrastructure to execute transparent, verifiable, and programmable sports trading decisions.

---

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge\&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge\&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=for-the-badge\&logo=tailwindcss)
![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=for-the-badge\&logo=solana)
![TxLINE](https://img.shields.io/badge/TxLINE-World_Cup_2026-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</p>

---

# 🏆 Solana World Cup Hackathon 2026

### Track

**Trading Tools & Autonomous Agents**

GoalAgent AI demonstrates how real-time sports data can power autonomous trading systems capable of making deterministic, transparent, and verifiable decisions using blockchain infrastructure.

Instead of functioning as a traditional sportsbook, GoalAgent AI continuously monitors FIFA World Cup matches, analyzes market movements, evaluates predefined strategies, simulates trade execution, and validates every settlement using TxLINE cryptographic proofs anchored on Solana.

---

# ✨ Key Features

* ⚽ Live FIFA World Cup Fixtures
* 📊 Real-Time Consensus Odds
* 🤖 Autonomous Trading Agent
* 📈 Deterministic Trading Strategies
* 🛡 Risk Management Engine
* 📡 Live Market Monitoring
* 📜 Real-Time System Logs
* 🔐 Cryptographic Settlement Validation
* ☀️ Solana Wallet Integration
* 🔄 Automatic Fallback Mode

---

# 🎯 The Problem

Sports markets evolve faster than humans can react.

Traditional sports trading platforms suffer from:

* Emotional decision-making
* Slow human reaction times
* Opaque settlement mechanisms
* Centralized infrastructures
* Delayed market data
* Lack of verifiable execution

Autonomous systems require deterministic logic, low-latency data, and transparent settlement mechanisms.

---

# 💡 Our Solution

GoalAgent AI combines:

* **TxLINE**
* **Solana**
* **Autonomous Agents**
* **Deterministic Trading Logic**

The platform continuously:

* Reads live FIFA World Cup data
* Detects significant odds movements
* Evaluates predefined trading rules
* Simulates autonomous trade execution
* Retrieves official validation proofs after settlement

Every decision is transparent and reproducible.

---

# 🚀 Why GoalAgent AI?

| Traditional Platforms  | GoalAgent AI                 |
| ---------------------- | ---------------------------- |
| Manual Trading         | Autonomous Trading Agent     |
| Emotional Decisions    | Deterministic Logic          |
| Centralized Settlement | Cryptographic Verification   |
| Opaque Infrastructure  | Transparent Pipeline         |
| Human Reaction Time    | Real-Time Automation         |
| Proprietary Results    | Verifiable Settlement Proofs |

---

# 🏗 System Architecture

```text
                    TxLINE API
                         │
                         ▼
              Live Odds & Match Data
                         │
                         ▼
                GoalAgent Engine
          ┌──────────┼──────────┐
          ▼          ▼          ▼
   Trading Agent  Risk Engine  Event Logger
          │
          ▼
   Decision Execution Engine
          │
          ▼
 Simulated Trade Execution
          │
          ▼
 Validation Proof Retrieval
          │
          ▼
      Solana Devnet
```

---

# 🔄 Autonomous Trading Workflow

```text
Read Live TxLINE Feed
          │
          ▼
Update Market Odds
          │
          ▼
Compare Previous Snapshot
          │
          ▼
Detect Sharp Movement
          │
          ▼
Evaluate Strategy
          │
          ▼
Risk Assessment
          │
          ▼
Generate Trading Signal
          │
          ▼
Simulate Trade Execution
          │
          ▼
Await Match Settlement
          │
          ▼
Retrieve Validation Proof
          │
          ▼
Store Final Result
```

---

# 📡 TxLINE Integration

The application follows the complete official authentication flow.

```text
Guest Authentication
        │
        ▼
Session Token
        │
        ▼
Token Activation
        │
        ▼
X-Api-Token
        │
        ▼
Live Fixtures
        │
        ▼
Consensus Odds
        │
        ▼
Settlement Validation
        │
        ▼
Cryptographic Proofs
```

---

# 📍 Available Endpoints

| Endpoint             | Purpose                 |
| -------------------- | ----------------------- |
| `/auth/guest/start`  | Guest Authentication    |
| `/token/activate`    | API Token Activation    |
| `/fixtures/live`     | Live World Cup Fixtures |
| `/proofs/validation` | Settlement Validation   |

---

# ⚙️ Technology Stack

## Frontend

* React 19
* TypeScript
* Vite
* Tailwind CSS
* Shadcn UI
* React Router

## Data Layer

* TxLINE API

## Blockchain

* Solana Devnet
* Wallet Adapter

## Validation

* Cryptographic Settlement Proofs

## Development

* React Hook Form
* Zod
* Recharts

---

# 📂 Project Structure

```text
src/
├── components/
├── hooks/
├── pages/
├── services/
│   └── txline.ts
├── utils/
├── App.tsx
└── main.tsx
```

---

# 🧠 Core Modules

### Trading Agent

* Market monitoring
* Opportunity detection
* Trading signals

### Risk Engine

* Exposure management
* Stop-loss simulation
* Strategy validation

### Execution Layer

* Trade simulation
* Settlement workflow
* Validation proof integration

### TxLINE Service

* Authentication
* Live Fixtures
* Odds retrieval
* Validation proofs

---

# 🛣 Roadmap

## Phase 1 ✅

* Wallet Connection
* Live Fixtures
* Trading Agent
* Validation Proofs
* Live Logs

## Phase 2

* Multiple Autonomous Agents
* Strategy Marketplace
* Agent vs Agent Arena

## Phase 3

* Liquidity Agents
* Portfolio Manager
* AI Strategy Optimization

## Phase 4

* Smart Contracts
* On-chain Execution
* USDC Settlement
* Production Deployment

---

# 🔒 Security

GoalAgent AI never relies on unofficial match results.

Every settlement is verified through:

* TxLINE
* Solana
* Cryptographic Validation Proofs

This guarantees deterministic, transparent, and trustworthy execution.

---

# 🎥 Demo

The demonstration showcases:

* Solana Wallet Connection
* TxLINE Authentication
* Live World Cup Fixtures
* Autonomous Trading Decisions
* Trading Signal Generation
* Execution Simulation
* Settlement Validation
* Cryptographic Proof Retrieval

---

# 🚀 Running Locally

Clone the repository

```bash
git clone https://github.com/your-username/goalagent-ai.git
```

Install dependencies

```bash
npm install
```

Run locally

```bash
npm run dev
```

Production build

```bash
npm run build
```

Preview

```bash
npm run preview
```

---

# 🚀 Built with Skip

This project was built end-to-end using **Skip**.

Skip enabled rapid product development by accelerating:

* ⚡ UI generation
* 🎨 Interface design
* 📱 Responsive layouts
* 🔄 Workflow creation
* 🚀 Rapid prototyping
* 🧩 Component generation

Learn more:

https://goskip.dev

---

# 📋 Hackathon Checklist

* ✅ Public Repository
* ✅ Working Application
* ✅ TxLINE Integration
* ✅ Autonomous Trading Agent
* ✅ Deterministic Trading Strategy
* ✅ Live Data Ingestion
* ✅ Solana Integration
* ✅ Production-Oriented Architecture

---

# 💭 Feedback on TxLINE

## What We Loved

* Excellent documentation
* Clean authentication flow
* Consistent API design
* Reliable sports data
* Low-latency responses
* Cryptographic settlement proofs

## Challenges

* Limited live World Cup fixtures during development required simulated fallback data.
* Additional autonomous trading examples would further improve the developer experience.

---

# 🌍 Vision

We believe sports data should become programmable infrastructure.

GoalAgent AI demonstrates how trusted real-time sports data, deterministic execution, and blockchain verification can create the next generation of autonomous sports trading systems.

Our vision is to enable transparent, intelligent, and verifiable autonomous agents powered by TxLINE and Solana.

---

# 👥 Team

## Beatriz Karoline Cordeiro da Silva

**Project Manager • Product Owner • Product Strategy**

* Product Vision
* Business Strategy
* Market Validation
* Product Management
* UX
* Pitch Development

🔗 https://www.linkedin.com/in/beatrizkcs/

---

## Sonia Janara Silva Barros

**Software Engineer • Backend Developer**

* Backend Architecture
* TxLINE Integration
* API Development
* Trading Logic
* Business Rules

🔗 https://www.linkedin.com/in/jhaysavi/

---

## Jarod Pereira da Silva

**Frontend Engineer • Blockchain Developer**

* React
* TypeScript
* Solana Integration
* Wallet Connection
* Frontend Architecture
* UI Development

🔗 https://www.linkedin.com/in/jarod-da-silva-pereira-633183209/

---

# ❤️ Acknowledgements

Special thanks to:

* **TxLINE**
* **TxODDS**
* **Solana Foundation**
* **Skip**

for providing the infrastructure that made this project possible.

---

# ⭐ Support the Project

If you enjoyed this project, consider giving this repository a **⭐ Star**.

It helps others discover GoalAgent AI and supports future development.

---

<p align="center">

**Built with ❤️ during the Solana World Cup Hackathon 2026**

</p>
