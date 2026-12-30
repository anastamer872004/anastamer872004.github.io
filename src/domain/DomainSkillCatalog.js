import { DOMAIN_KEYS } from '../constants/PortfolioConstants.js';

/**
 * Catalog defining the nine required AI Engineering capability domains.
 */
export class DomainSkillCatalog {
  /**
   * Initializes the frozen catalog of domain definitions.
   */
  constructor() {
    this.domains = Object.freeze([
      Object.freeze({
        key: DOMAIN_KEYS.LLM,
        label: 'LLMs',
        shortLabel: 'LLMs',
        tagline: 'Production Gemini pipelines, retry/circuit-breaker resilience, guardrails, and evals-as-code.',
        highlightMetric: 'FinOps + Resilience',
        skills: Object.freeze(['Google Gemini', 'Prompt Engineering', 'Circuit Breakers', 'Guardrails', 'Evals-as-Code']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.RAG,
        label: 'RAG',
        shortLabel: 'RAG',
        tagline: 'Hybrid dense + lexical retrieval with RRF fusion, cross-signal reranking, and regression evals.',
        highlightMetric: '1.00 Recall & MRR',
        skills: Object.freeze(['pgvector', 'Okapi BM25', 'RRF (k=60)', 'Cross-Signal Rerank', 'PubMed & Tavily']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.AGENTS,
        label: 'AI Agents',
        shortLabel: 'Agents',
        tagline: 'Tool-calling orchestrators, MCP server routing, and bounded conversation memory.',
        highlightMetric: '16 Clinic Tools',
        skills: Object.freeze(['Multi-Agent Flows', 'MCP Servers', 'Pydantic Tools', 'Query Rewriting', 'Human Handoff']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.N8N,
        label: 'n8n Automation',
        shortLabel: 'n8n',
        tagline: 'Modular multi-workflow revenue and omnichannel messaging orchestration.',
        highlightMetric: '21+ Workflows',
        skills: Object.freeze(['n8n v2.47+', 'Evolution API', 'Error Triggers', 'Data Tables', 'SHA-256 Webhooks']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.BACKEND,
        label: 'Backend & MLOps',
        shortLabel: 'Backend',
        tagline: 'Multi-tenant async APIs, Redis reliability, OpenTelemetry/Prometheus observability, and Locust load testing.',
        highlightMetric: '54/54 Tests · 0% Fail',
        skills: Object.freeze(['FastAPI & PostgreSQL', 'Redis & JWT/RBAC', 'OpenTelemetry & Grafana', 'Locust & Pytest', 'Docker & uv CI']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.CV,
        label: 'Computer Vision',
        shortLabel: 'Vision',
        tagline: 'Deepfake forensics, hierarchical video action recognition, and facial AI.',
        highlightMetric: '4,830 Frames',
        skills: Object.freeze(['FFT/DCT & ELA', 'LBP Texture', 'DeepFace', 'GFPGAN', 'FasNet Anti-Spoof']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.DL,
        label: 'Deep Learning',
        shortLabel: 'DL',
        tagline: 'PyTorch architectures from scratch, ResNet transfer learning, and temporal LSTMs.',
        highlightMetric: '8 Ablations',
        skills: Object.freeze(['PyTorch', 'CNNs', 'ResNet', 'Stacked LSTMs', 'Spatial Pooling']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.NLP,
        label: 'NLP',
        shortLabel: 'NLP',
        tagline: 'Multilingual Egyptian Arabic, MSA, and English processing with safety checks.',
        highlightMetric: 'ar-EG / MSA / EN',
        skills: Object.freeze(['Arabic Stemming', 'Intent Classification', 'PII Redaction', 'Injection Defense', 'TF-IDF']),
      }),
      Object.freeze({
        key: DOMAIN_KEYS.ML,
        label: 'Machine Learning',
        shortLabel: 'ML',
        tagline: 'Classical tabular pipelines, imbalance handling, ensembles, and route optimization.',
        highlightMetric: '0.47672 RMSLE',
        skills: Object.freeze(['Scikit-learn', 'XGBoost', 'SMOTE', 'Voting Ensemble', 'Feature Engineering']),
      }),
    ]);
  }

  /**
   * Returns all nine domain definitions in display order.
   * @returns {ReadonlyArray<Readonly<Record<string, unknown>>>}
   */
  getAllDomains() {
    return this.domains;
  }

  /**
   * Retrieves a domain definition by its canonical key.
   * @param {string} key - Canonical domain key from DOMAIN_KEYS.
   * @returns {Readonly<Record<string, unknown>> | null}
   */
  getDomainByKey(key) {
    if (!key) {
      return null;
    }
    return this.domains.find((domain) => domain.key === key) ?? null;
  }
}
