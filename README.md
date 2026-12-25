<div align="center">

# 🤖 Signal AI Agent Platform

### Signal-native AI Agent Platform for Realtime Customer Support & Conversational Commerce

<p align="center">
  A production-grade AI agent platform bridging <strong>Signal messaging</strong> with <strong>realtime SSE event streams</strong>, <strong>streaming Copilot generation</strong>, <strong>multimodal attachments (vision & audio)</strong>, <strong>LangGraph stateful agents</strong>, <strong>scoped RAG retrieval</strong> (Qdrant), <strong>extensible MCP tools</strong>, and <strong>deep runtime observability</strong>.
</p>

[![Release](https://img.shields.io/github/v/release/yuanweize/signal-ai-agent-platform?color=7c3aed&label=Release)](https://github.com/yuanweize/signal-ai-agent-platform/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/yuanweize/signal-ai-agent-platform/ci.yml?branch=main&label=CI)](https://github.com/yuanweize/signal-ai-agent-platform/actions)
[![Docker Ready](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://github.com/yuanweize/signal-ai-agent-platform/pkgs/container/signal-ai-agent-platform-backend)
[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](backend/pyproject.toml)
[![React](https://img.shields.io/badge/React-18%20%2B%20Vite-61DAFB?logo=react&logoColor=black)](frontend/package.json)
[![New original work: PolyForm NC](https://img.shields.io/badge/new%20work-PolyForm%20NC-blue.svg)](LICENSE.md)

[English](README.md) • [简体中文](README.zh-CN.md) • [Documentation](docs/ARCHITECTURE.md) • [Release Notes](CHANGELOG.md)

</div>

---

<div align="center">
  <img src="assets/screenshots/admin-overview.png" width="900" alt="Signal AI Agent Platform Admin Overview" style="border-radius: 12px; box-shadow: 0 12px 36px rgba(0,0,0,0.35);">
  <p><em>Signal AI Agent Platform Executive Console — Real-time operational telemetry, messaging volume, module health, and catalog metrics</em></p>
</div>

<div align="center">
  <img src="assets/screenshots/ai-studio-overview.png" width="900" alt="Signal Market Bot AI Studio" style="border-radius: 12px; box-shadow: 0 12px 36px rgba(0,0,0,0.35);">
  <p><em>AI Studio Observability & Operations Console — Truthful token telemetry, latency percentiles, structured usage breakdown, and 4-group management workflow</em></p>
</div>

### 📸 Product Tour

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/ai-studio-trace.png" alt="Runs & Trace Inspector" style="border-radius: 8px;">
      <br><strong>Runs & Trace Inspector</strong><br><em>Slide-over execution inspector with per-call model telemetry & token breakdown</em>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/inbox-copilot.png" alt="Inbox Copilot & Takeover" style="border-radius: 8px;">
      <br><strong>Inbox Copilot & Takeover</strong><br><em>Human-in-the-loop assisted draft review, provenance tracking, and takeover controls</em>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/ai-settings.png" alt="AI Engine Configuration" style="border-radius: 8px;">
      <br><strong>Runtime AI Engine Settings</strong><br><em>Universal OpenAI-compatible configuration, model probing, and encrypted storage</em>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/campaigns.png" alt="Targeted Broadcast Campaigns" style="border-radius: 8px;">
      <br><strong>Targeted Broadcast Campaigns</strong><br><em>Smart group broadcasting composer with dry-run verification and delivery analytics</em>
    </td>
  </tr>
</table>

---

## 🌟 Overview

**Signal AI Agent Platform** is a **Signal-native AI customer support and conversational commerce platform** designed specifically for the Signal messaging ecosystem. It bridges end-to-end Signal messaging with modern LLM intelligence, human agent intervention, e-commerce catalog management, and automated broadcast campaigns.

With **v0.5 Realtime & Multimodal Intelligence**, the system delivers:
1. **Realtime SSE Event Architecture**: Low-latency reactive updates across Inbox, Copilot drafts, and AI runs with bounded queues and replay recovery.
2. **Streaming Copilot Generation**: Live typewriter-style response formulation for human operators with instant cancellation and complete token telemetry.
3. **Multimodal Signal Pipeline**: Secure visual understanding of product images/receipts and speech-to-text audio note transcription with strict SSRF and MIME controls.
4. **LangGraph Agent Workflow**: Stateful agent orchestration combining Progressive Skills, Scoped RAG, Durable Memory, and MCP tool governance.

---

## 🚀 Key Features

### ⚡ Realtime & Multimodal Intelligence (v0.5)
- **Realtime SSE Event Stream**: Production-grade `RealtimeEventBroker` with per-client bounded backpressure (100 event max), replay buffers with `Last-Event-ID`, automatic exponential backoff reconnection, and privacy-filtered event broadcast.
- **Streaming Copilot Drafting**: Human-in-the-loop Copilot generation streams incremental tokens to the operator console with client abort cancellation. Stream tokens are strictly confined to the admin UI—partial tokens are never transmitted over the Signal network.
- **Multimodal Image Understanding**: Vision-capable LLM analysis for customer-submitted images (products, receipts, screenshots). Images are treated as untrusted user inputs with prompt injection safeguards.
- **Voice Note Transcription**: Speech-to-text audio pipeline transcribing customer voice notes with strict MIME validation, temporary file isolation (0600 mode, instant cleanup), and operator transcript inspection.
- **Observable Capability Diagnostics**: Transparent status monitoring across Text LLM, Streaming, Vision, Audio, Qdrant Vector Store, MCP, and Signal Gateway.

### 🤖 Agentic Architecture & Governance
- **LangGraph Agent Workflow**: Directed state graph executing progressive skill discovery, multi-scope RAG, tool authorization, grounded generation, and decision classification (`reply`, `draft_for_human`, `handoff`, `no_reply`).
- **Production Runtime Factory**: Eliminates silent fallback to fake providers in production. Production deployments connect directly to live OpenAI-compatible LLM/Embedding endpoints and Qdrant vector database.
- **Strict Group Privacy Invariant (P0)**: Group chat conversations are strictly forbidden from retrieving private user documents or loading private user memories.
- **Message Provenance Tracking**: Strict origin classification (`customer`, `ai_auto`, `human_ai_assisted`, `human_manual`, `system`, `campaign`) linked to `ai_run_id` for explainable AI auditing.
- **Scoped RAG Knowledge Base**: Qdrant vector storage with point UUID mapping, dense retrieval, and full relational-to-vector reindexing (`POST /api/ai-studio/knowledge/reindex`).
- **Durable Scoped Memory**: Automated customer preference extraction bound to canonical user identity (phone number & Signal UUID map to the same namespace) with individual deletion support.
- **Governed Tools & Model Context Protocol (MCP)**: Official Python `mcp` SDK stdio client integration. Sensitive tools (e.g. refunds) trigger supervisor drafts (`draft_for_human`) rather than autonomous execution.
- **Human-in-the-Loop Learning Loop**: Detects operator edits, curates learning candidates, allows one-click FAQ promotion, and exports fine-tuning JSONL datasets.
- **Deterministic Contract Evaluation**: 32-case deterministic evaluation suite (`python evals/run_evals.py`) scoring pass rate (100%), decision accuracy (100%), keyword recall, and latency in CI.

### 🎛️ AI Studio Observability & Operations Console
- **Truthful Runtime Telemetry**: Dashboard metrics, component status badges, and token usage reflect real runtime diagnostics rather than decorative mock values.
- **Provider-Neutral Token Telemetry**: Complete token breakdowns (`input`, `output`, `cached`, `reasoning`) and realistic pricing estimation with fallback for unconfigured models.
- **Hierarchical Information Architecture**: Streamlined 4-group workflow: **Operate** (Overview, Runs & Traces, Diagnostics), **Knowledge** (RAG Knowledge, Memory, Skills), **Automation** (Tools & MCP), and **Improve** (Learning Loop, Prompts, Evaluations).
- **Runs & Model-Call Trace Explorer**: Full execution tracing with decision/error filters, token inspection, and per-turn model call breakdown (`ai_model_calls`).
- **Interactive Live Diagnostics**: Instant probe testing for live LLM providers verifying connection latency, streaming capability, vision support, audio transcription, embeddings, and token consumption.
- **Golden Evaluation Suite**: Persisted evaluation runs with dual-mode benchmark support (32 deterministic invariant test cases + configurable live LLM evaluations).

### 📥 Support Inbox & Takeover
- **Realtime Dual-Pane Console**: Complete customer conversation visibility with reactive SSE updates, unread counters, message search, and type filters.
- **4-State Takeover Engine**: Seamlessly toggle between **Auto (AI)**, **Copilot (Assisted Drafts)**, **Manual (Human Only)**, and **Paused (Mute)** with pre-send state locks.
- **Delivery State Machine**: Comprehensive message lifecycle tracking (`received` / `pending` -> `sent` / `failed` -> `delivered` -> `read`) with one-click failed message retries.
- **Multimodal Attachments & Reactions**: Native parsing and rendering of media attachments (with expandable vision analysis and voice transcripts) and emoji reactions.

### ⚡ Resilient Event Ingestion Pipeline
- **Backpressure-Controlled Queue**: Bounded in-memory event pipeline (`maxsize=1000`) preventing memory spikes during message surges.
- **Concurrent Worker Pool**: Multi-worker asynchronous processing with per-conversation partition locking to guarantee strict chronological message order without blocking unrelated chats.
- **Robust Deduplication**: Dual-layer deduplication combining fast LRU in-memory filtering with database unique constraints across reconnect cycles.

### 📢 Targeted Campaign Broadcasts
- **Smart Group Broadcasting**: Disseminate announcements and updates to selected Signal groups.
- **Policy Guardrails**: Built-in quiet hours protection, group blacklisting, and a zero-risk dry-run preview mode.

### 🔒 Operational Security & Zero-.env Configuration
- **First-Run Security Bootstrap**: One-time setup wizard configuring administrative credentials with scrypt password hashing and optional TOTP 2FA.
- **Encrypted Runtime Configuration**: Configure Signal gateways, AI API keys, retention periods, and prompts directly in the UI with automated credential masking and encrypted DB storage.
- **Comprehensive Audit Trail**: Structured event logging recording authentication attempts, takeover actions, and configuration updates.

---

## 📚 Technical Documentation

- 🏛️ [System Architecture & Data Flows](docs/ARCHITECTURE.md)
- 🤖 [AI Platform Subsystems & Runtime Factory](docs/AI_PLATFORM.md)
- 🔒 [Security & Privacy Invariants](docs/SECURITY_PRIVACY.md)
- 🧪 [Testing Architecture & Verification Matrix](docs/TESTING.md)
- 🗺️ [Product Roadmap](docs/ROADMAP.md)
- 🔄 [Database Migration Guide (Alembic)](docs/MIGRATION.md)
- 🔌 [Signal Gateway API Contract & Webhooks](docs/SIGNAL_API_CONTRACT.md)
- 📱 [Real Signal Environment Validation Guide](docs/REAL_SIGNAL_VALIDATION.md)
- 🔍 [v0.4 Reality Audit Report](docs/releases/v0.4.0-audit.md)

---

## 🏗️ Architecture

```mermaid
flowchart TD
    subgraph Signal Gateway
        SG[Signal-CLI REST API]
    end

    subgraph Core Pipeline
        EV[Event Ingestion Pipeline]
        WQ[Bounded Worker Queue]
        PL[Partition Locking]
        OMS[Outbound Message Service]
    end

    subgraph AI Runtime
        AR[AgentRuntime Factory]
        LG[LangGraph StateGraph]
        RAG[Qdrant Scoped RAG]
        MEM[Durable Scoped Memory]
        MCP[MCP Tool Gateway]
    end

    subgraph Storage
        DB[(SQLite / PostgreSQL DB)]
        QD[(Qdrant Vector DB)]
    end

    SG -->|Webhook| EV
    EV --> WQ
    WQ --> PL
    PL --> AR
    AR --> LG
    LG --> RAG
    LG --> MEM
    LG --> MCP
    RAG --> QD
    MEM --> DB

    LG -->|Decision: Reply| OMS
    LG -->|Decision: Draft| DB
    OMS --> SG
```

---

## 🛠️ Local Development

### Backend Setup

```bash
cd backend

# Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies in editable mode
pip install -e ".[dev]"

# Run test suite and lint checks
pytest tests/ -v
ruff check app tests evals
ruff format --check app tests evals

# Run deterministic agent contract evaluation suite (32 cases)
python evals/run_evals.py

# Launch development server
uvicorn app.main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend

# Install Node dependencies
npm ci

# Run component test suites and linter
npm test
npm run lint
npx tsc --noEmit
npm run build

# Start development server with HMR
npm run dev
```

---

## 📊 Technical Specifications

| Layer | Technologies |
|---|---|
| **Backend Framework** | [FastAPI](https://fastapi.tiangolo.com/) 0.115+ (Asynchronous Python 3.12) |
| **Agent Orchestration**| [LangGraph](https://github.com/langchain-ai/langgraph) + StateGraph + Progressive Skills |
| **Vector Store** | [Qdrant](https://qdrant.tech/) via official `qdrant-client` 1.10+ (`query_points`) |
| **Tool Protocol** | Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) Python SDK 2.x |
| **ORM & Database** | [SQLAlchemy](https://www.sqlalchemy.org/) 2.0 (AsyncIO) + [aiosqlite](https://github.com/omnilib/aiosqlite) (SQLite production-tested, PostgreSQL on roadmap) + [Alembic](https://alembic.sqlalchemy.org/) linear migrations |
| **Frontend Stack** | [React](https://react.dev/) 18 + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/) + [React Router](https://reactrouter.com/) 7.18+ |
| **Styling System** | [Tailwind CSS](https://tailwindcss.com/) + [DaisyUI](https://daisyui.com/) |
| **Security & Auth** | Scrypt KDF + Fernet DB secret encryption + [PyOTP](https://github.com/pyauth/pyotp) (TOTP 2FA) + [python-jose](https://github.com/mpdavis/python-jose) (JWT) |
| **Quality Gates** | [pytest](https://docs.pytest.org/) (157 passing tests) + [Vitest](https://vitest.dev/) (23 passing tests across 7 files) + Deterministic AI eval (32 cases, 100% pass) + Migration lifecycle (6/6) + Docker Compose runtime smoke ([Details](docs/TESTING.md)) |
| **Deployment** | Docker multi-stage builds + Docker Compose + GitHub Container Registry (GHCR) |

---

## 📄 License

New original development is source-available under [PolyForm Noncommercial 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.txt). Commercial permissions beyond the applicable terms are available by separate written agreement. Earlier MIT grants, including unchanged baseline material, remain valid. See [license scope and commercial authorization](LICENSE.md).
