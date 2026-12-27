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
        title: 'OmniClinic AI — Multi-Tenant Omnichannel AI Platform',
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
          'Production multi-tenant AI clinic operations backend unifying Web Chat, WhatsApp, Telegram, and Messenger with Arabic/English Hybrid RAG and 8 live n8n workflows.',
        problem:
          'Clinics lose bookings and expose patient safety risks when inquiries scatter across chat channels without concurrency-safe scheduling, grounded knowledge retrieval, or bilingual guardrails.',
        metrics: Object.freeze([
          '1.00 Recall@3',
          '0.975 MRR',
          '0.9815 NDCG@3',
          '100% Faithfulness',
          '29/29 Pytest · 0 Mypy (113 files)',
        ]),
        architecture: Object.freeze([
          '23 PostgreSQL tables, 11 FastAPI v1 routers, and 5-role RBAC with JWT/scrypt auth plus DB-enforced idempotency and partial unique index blocking double-booking conflicts (409).',
          'Observable 7-stage multilingual AI pipeline (ar-EG, MSA, EN): prompt-injection and PII guardrails, pre-LLM clinical safety escalation gate, bounded memory with query rewriting, and 16 Pydantic-validated tools.',
          'Hybrid RAG fusing 256-dim gemini-embedding-001 vectors, Arabic light-stemmed Okapi BM25, Reciprocal Rank Fusion (k = 60), and a cross-signal reranker cutting unanswerable false positives from 1.00 to 0.00.',
          'FinOps Gemini model tiering with fallback, 8 live n8n workflows (16 modular templates), and live deployment across Railway (Docker) and Hugging Face Spaces.',
        ]),
        stack: Object.freeze([
          'Python 3.12',
          'FastAPI',
          'PostgreSQL',
          'pgvector',
          'Google Gemini',
          'n8n',
          'Evolution API',
          'Docker',
          'Railway',
          'React',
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
    ]);
  }
}
