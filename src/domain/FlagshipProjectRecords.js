import { DOMAIN_KEYS, PROJECT_STATUS } from '../constants/PortfolioConstants.js';

/**
 * Verified flagship live and local production-grade project definitions.
 */
export class FlagshipProjectRecords {
  /**
   * Returns the four featured flagship AI engineering projects.
   * @returns {ReadonlyArray<Readonly<Record<string, unknown>>>}
   */
  getRecords() {
    return Object.freeze([
      Object.freeze({
        id: 'omniclinic-ai',
        title: 'OmniClinic AI — Production Multi-Tenant AI Clinic Platform',
        year: '2026',
        status: PROJECT_STATUS.LIVE,
        featured: true,
        domains: Object.freeze([
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.RAG,
          DOMAIN_KEYS.AGENTS,
          DOMAIN_KEYS.BACKEND,
          DOMAIN_KEYS.N8N,
          DOMAIN_KEYS.NLP,
        ]),
        summary:
          'Production-hardened multi-tenant AI clinic backend unifying Web Chat, WhatsApp, Telegram, and Messenger with Arabic/English Hybrid RAG, OpenTelemetry/Prometheus observability, Locust-verified concurrency, and 8 live n8n workflows.',
        problem:
          'Clinics lose bookings and expose patient safety risks when inquiries scatter across chat channels without concurrency-safe scheduling, grounded bilingual retrieval, resilience controls, or production observability.',
        metrics: Object.freeze([
          '1.00 Recall@3 & MRR (v2.0)',
          '54/54 Pytest · 0 CVEs',
          '0% Fail @ 75u Locust',
          '100% Faithfulness · 0.00 FP',
          '-97.1% SQL Queries (20x)',
          '0 Mypy (142 files)',
        ]),
        architecture: Object.freeze([
          '23 PostgreSQL tables, 11 FastAPI v1 routers, 5-role RBAC/JWT with thread-offloaded scrypt auth, Redis Lua rate limiting & distributed locks, DB/header idempotency, SSRF defense, and a partial unique index blocking double-booking conflicts (409).',
          'Observable 7-stage multilingual AI pipeline (ar-EG, MSA, EN): EN/AR and indirect-RAG prompt-injection & PII guardrails, pre-LLM clinical safety gate, bounded memory with query rewriting, 16 Pydantic-validated tools, Gemini retry/circuit-breaker fallback, and 8 live n8n workflows (16 modular templates).',
          'Hybrid RAG fusing 256-dim gemini-embedding-001 vectors, Arabic light-stemmed Okapi BM25, Reciprocal Rank Fusion (k = 60), and cross-signal-v2 reranking; verified via a versioned 25-case Clinic v2.0 eval suite achieving 1.00 Recall@3, 1.00 MRR, 1.00 NDCG@3, 100% Citation Faithfulness, and 0.00 unanswerable false positives.',
          'Production MLOps & performance engineering: OpenTelemetry parent-child trace propagation, Prometheus/Grafana alerting, O(1) batch hydration cutting appointment SQL queries 97.1% (136 -> 4, 20x faster), 5-profile Locust load testing (3,974 reqs up to 75 concurrent users, 0.00% errors), uv lockfile (0 CVEs, 0 Bandit issues), and live Railway + Hugging Face Spaces deployment.',
        ]),
        stack: Object.freeze([
          'Python 3.12',
          'FastAPI',
          'PostgreSQL',
          'pgvector',
          'Redis',
          'Google Gemini',
          'OpenTelemetry',
          'Prometheus & Grafana',
          'Locust',
          'n8n',
          'Docker',
          'uv',
          'Railway',
        ]),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/OmniSupport-Ai',
          demo: 'https://huggingface.co/spaces/AnasTamer/OmniClinic-AI',
          api: 'https://omniclinic-app-production.up.railway.app',
        }),
      }),
      Object.freeze({
        id: 'forensic-ai-suite',
        title: 'AI-Powered Forensic Suite (Graduation Project)',
        year: '2026',
        status: PROJECT_STATUS.LIVE,
        featured: true,
        domains: Object.freeze([
          DOMAIN_KEYS.CV,
          DOMAIN_KEYS.DL,
          DOMAIN_KEYS.RAG,
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.BACKEND,
        ]),
        summary:
          'Containerized forensic AI platform uniting deepfake detection, DNA phenotyping, facial recognition, age estimation, GFPGAN restoration, and a PubMed-grounded RAG assistant.',
        problem:
          'Forensic analysis typically requires stitching together isolated tools for synthetic-media verification, genetic trait prediction, image restoration, and literature-backed reporting.',
        metrics: Object.freeze([
          '6 AI Modules',
          '41-SNP HIrisPlex-S',
          'PubMed + Tavily RAG',
        ]),
        architecture: Object.freeze([
          'Multi-signal deepfake detector fusing FFT/DCT frequency artifacts, LBP texture uniformity, Error Level Analysis (ELA), color/noise coherence, EXIF metadata inspection, and FasNet anti-spoofing.',
          'Genomic DNA phenotyping using IrisPlex (6 SNPs), HIrisPlex (22 SNPs), and HIrisPlex-S (41 SNPs) supporting VCF/CSV/TSV/raw sequence inputs to generate 2D facial composite sketches.',
          'DeepFace recognition, age estimation, and GFPGAN face restoration integrated alongside a RAG Forensic Assistant combining PubMed and Tavily retrieval with Gemini synthesis.',
          'Exposed through dual interfaces: FastAPI REST services and an interactive Streamlit dashboard packaged with Docker and deployed to Hugging Face Spaces.',
        ]),
        stack: Object.freeze([
          'Python',
          'PyTorch',
          'FastAPI',
          'Streamlit',
          'DeepFace',
          'GFPGAN',
          'Google Gemini',
          'Docker',
        ]),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/Forensic-Project',
          demo: 'https://huggingface.co/spaces/AnasTamer/Dashboard-Forensic',
        }),
      }),
      Object.freeze({
        id: 'volleyball-activity-recognition',
        title: 'Volleyball Group Activity Recognition (CVPR 2016)',
        year: '2025',
        status: PROJECT_STATUS.LIVE,
        featured: true,
        domains: Object.freeze([DOMAIN_KEYS.DL, DOMAIN_KEYS.CV]),
        summary:
          'PyTorch reproduction of the CVPR 2016 two-stage hierarchical LSTM architecture classifying 8 volleyball group activities across 4,830 annotated frames.',
        problem:
          'Recognizing multi-player team actions from video requires modeling both individual athlete temporal dynamics and team-level spatial interactions simultaneously.',
        metrics: Object.freeze([
          '4,830 Annotated Frames',
          '55 Match Videos',
          '8 Ablation Baselines',
        ]),
        architecture: Object.freeze([
          'Fine-tuned ResNet backbone extracting 2,048-dimensional per-player visual descriptors from match video sequences.',
          'Stage 1 player-level stacked LSTMs capturing individual action dynamics before applying team-level 2-group spatial feature pooling.',
          'Stage 2 scene-level LSTM aggregating team representations to classify 8 distinct group activities.',
          'Structured ablation study evaluating 8 baseline models across temporal depth and spatial pooling strategies, deployed as a Gradio demo on Hugging Face Spaces.',
        ]),
        stack: Object.freeze([
          'Python',
          'PyTorch',
          'ResNet',
          'Hierarchical LSTM',
          'Computer Vision',
          'Gradio',
        ]),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/Volley-Ball-Project',
          demo: 'https://huggingface.co/spaces/AnasTamer/volleyball-activity-recognition',
        }),
      }),
      Object.freeze({
        id: 'n8n-b2b-sales-engine',
        title: 'End-to-End B2B Sales Automation Engine (13 n8n Workflows)',
        year: '2026',
        status: PROJECT_STATUS.LOCAL,
        featured: true,
        domains: Object.freeze([
          DOMAIN_KEYS.N8N,
          DOMAIN_KEYS.AGENTS,
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.NLP,
          DOMAIN_KEYS.BACKEND,
        ]),
        summary:
          'Modular n8n v2.47+ revenue pipeline automating lead discovery, Gemini ICP scoring, Notion CRM sync, reply NLP classification, proposals, and SHA-256 contract e-signatures.',
        problem:
          'B2B agencies lose 12–18 hours per week to fragmented lead enrichment, inconsistent follow-ups, manual proposal drafting, and unlogged CRM state transitions.',
        metrics: Object.freeze([
          '13 Modular Workflows',
          '6 Notion CRM DBs',
          'SHA-256 E-Sign Portal',
        ]),
        architecture: Object.freeze([
          'Orchestration layer (M0, E1, S1–S3) implementing idempotent Notion CRM repository upserts with 350ms rate-limit guards, async n8n Data Table audit logging, and global error alerting to Telegram/Slack.',
          'Acquisition pipeline (W1–W4): Apify and Apollo enrichment with JS deduplication, Gemini ICP 1–10 scoring, personalized cold outreach, and Gmail Trigger reply classification.',
          'Closing pipeline (W5–W7B): automated Google Docs PDF proposal generation, daily multi-touch follow-up cadence, contract generation, and a webhook HTML E-Sign portal storing SHA-256 digests.',
          'Built locally in D:\\Ai\\N8N Sales Project with structured demo payloads and automated test script, ready for public GitHub publication.',
        ]),
        stack: Object.freeze([
          'n8n v2.47+',
          'Google Gemini',
          'Notion CRM',
          'Gmail API',
          'Google Docs/Drive',
          'JavaScript',
          'Webhooks',
        ]),
        links: Object.freeze({}),
      }),
      Object.freeze({
        id: 'n8n-production-hybrid-rag',
        title: 'Multi-Tenant Production Hybrid RAG Copilot (n8n)',
        year: '2026',
        status: PROJECT_STATUS.GITHUB,
        featured: true,
        domains: Object.freeze([
          DOMAIN_KEYS.N8N,
          DOMAIN_KEYS.RAG,
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.NLP,
          DOMAIN_KEYS.BACKEND,
        ]),
        summary:
          'Single-workflow B2B SaaS Hybrid RAG API in pure n8n with SHA-256 API key auth, 3-tier RBAC isolation, sliding-window rate limiting, 256d Gemini + Okapi BM25 + RRF (k=60), escalation tickets, and live tenant metrics.',
        problem:
          'Enterprise multi-tenant copilots require strict tenant/RBAC isolation, predictable rate limiting, hybrid lexical-semantic retrieval, and auditability without deploying separate vector databases.',
        metrics: Object.freeze([
          '256d Cosine + BM25 + RRF',
          '9/9 Security & Isolation Tests',
          '55 Nodes · 0 External DBs',
          'SHA-256 Auth · 3-Tier RBAC',
        ]),
        architecture: Object.freeze([
          'Organized into 4 node groups backed by 5 persistent n8n Data Tables (Tenants, Documents, Chunks, Escalations, Audit Logs) with zero external vector database dependencies.',
          'Enforces SHA-256 hashed X-API-Key authentication (401), admin RBAC ingest/metrics guards (403), per-tenant deduplication (409), and sliding-window rate limiting (429 Retry-After: 60).',
          'Filters chunks by tenantId and 3-tier visibility before fusing 256-dim L2-normalized Gemini embeddings, Okapi BM25, and Reciprocal Rank Fusion (k = 60) with grounded synthesis.',
          'Creates high-priority human escalation tickets on low-confidence answers, exposes an admin-only live tenant metrics endpoint, and captures runtime failures via an Error Trigger audit logger.',
        ]),
        stack: Object.freeze([
          'n8n',
          'Google Gemini',
          'Okapi BM25',
          'Reciprocal Rank Fusion',
          'n8n Data Tables',
          'JavaScript',
          'RBAC',
          'Webhooks',
        ]),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/n8n-production-hybrid-rag',
        }),
      }),
      Object.freeze({
        id: 'n8n-enterprise-agentic-rag',
        title: 'Enterprise Agentic RAG Knowledge Platform (n8n)',
        year: '2026',
        status: PROJECT_STATUS.GITHUB,
        featured: true,
        domains: Object.freeze([
          DOMAIN_KEYS.N8N,
          DOMAIN_KEYS.RAG,
          DOMAIN_KEYS.AGENTS,
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.NLP,
        ]),
        summary:
          'Single-workflow Enterprise Agentic RAG platform built 100% natively in n8n featuring Form & API ingestion, adaptive LangChain multi-tool routing, LLM-as-a-Judge faithfulness scoring, and auto-rehydration on publish.',
        problem:
          'Standard RAG demos break after workflow restarts, hallucinate from stale memory, or fail to audit answer groundedness and citation quality across multi-document queries.',
        metrics: Object.freeze([
          '5/5 Groundedness & Relevance',
          '69 Nodes · 5 Triggers',
          'Auto-Rehydrate on Publish',
          'LLM-as-a-Judge Guardrails',
        ]),
        architecture: Object.freeze([
          '5 modular node groups spanning Form Upload (PDF/TXT/MD/CSV/JSON/DOCX) and REST API ingestion with schema validation (400), SHA-256 deduplication (409), and overwrite support.',
          'Adaptive Agentic RAG Engine using a LangChain AI Agent (Gemini) with forced first-iteration tool calling to route between direct chat, catalog inspection, and multi-document retrieval.',
          'LLM-as-a-Judge evaluator scoring groundedness (1–5), relevance (1–5), citation presence, and hallucination risk, logging every execution into a persistent Query Analytics Data Table.',
          'Auto-rehydration branch rebuilds the vector index from persisted fullContent rows in RAG Documents Registry on publish (5 docs to 10 chunks in 2.53s).',
        ]),
        stack: Object.freeze([
          'n8n',
          'LangChain AI Agent',
          'Google Gemini',
          'LLM-as-a-Judge',
          'n8n Data Tables',
          'JavaScript',
          'Webhooks',
        ]),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/n8n-enterprise-agentic-rag',
        }),
      }),
      Object.freeze({
        id: 'n8n-text-to-sql-guardrails',
        title: 'Enterprise Text-to-SQL Guardrails Engine (n8n)',
        year: '2026',
        status: PROJECT_STATUS.GITHUB,
        featured: true,
        domains: Object.freeze([
          DOMAIN_KEYS.N8N,
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.NLP,
          DOMAIN_KEYS.BACKEND,
        ]),
        summary:
          'Single-workflow 5-layer defense-in-depth Text-to-SQL engine in pure n8n with SHA-256 RBAC auth, prompt-injection firewall, schema pruning, deterministic read-only SQL verification, sandboxed JS execution, PII masking, and compliance metrics.',
        problem:
          'Exposing LLMs directly to SQL databases invites prompt injection, destructive DDL/DML execution, cross-role PII leaks, and runaway full-table queries.',
        metrics: Object.freeze([
          '5-Layer SQL Firewall',
          '10/10 Security & SQL Tests',
          'RBAC + PII Auto-Masking',
          '0 External DBs · Pure n8n',
        ]),
        architecture: Object.freeze([
          'Layer 1 & 2: SHA-256 X-API-Key authentication (401), sliding-window 60s per-role rate limiter (429 Retry-After), prompt-injection/DML input firewall (403), and dynamic role-pruned schema generation via Gemini with autoFix structured parsing.',
          'Layer 3: Deterministic zero-trust SQL verifier enforcing single read-only SELECT, blocking comments/DDL/DML/UNION/tautologies/SELECT *, validating table allowlists and blocked columns (plus global ssnLast4), and auto-clamping LIMIT to role caps.',
          'Layer 4: Sandboxed pure-JS SQL executor (zero eval/Function) supporting JOIN, WHERE, GROUP BY, HAVING, ORDER BY, aggregates, and arithmetic over 5 n8n Data Tables with 1-hop LLM repair re-verified through Layer 3.',
          'Layer 5: Post-execution PII redaction (email/phone masking for privileged roles, blocking for analysts), grounded executive synthesis, admin-only compliance metrics endpoint, and Error Trigger audit logging.',
        ]),
        stack: Object.freeze([
          'n8n',
          'Text-to-SQL',
          'Google Gemini',
          'SQL Guardrails',
          'RBAC',
          'PII Redaction',
          'n8n Data Tables',
          'JavaScript',
        ]),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/n8n-text-to-sql-guardrails',
        }),
      }),
    ]);
  }
}
