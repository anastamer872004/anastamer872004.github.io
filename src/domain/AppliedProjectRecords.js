import { DOMAIN_KEYS, PROJECT_STATUS } from '../constants/PortfolioConstants.js';

/**
 * Verified local lab, hackathon, machine learning, and foundational deep learning project definitions.
 */
export class AppliedProjectRecords {
  /**
   * Returns five applied engineering, ML, DL, and local multi-agent projects.
   * @returns {ReadonlyArray<Readonly<Record<string, unknown>>>}
   */
  getRecords() {
    return Object.freeze([
      Object.freeze({
        id: 'multimodal-mcp-agent-suite',
        title: 'Multimodal MCP Multi-Agent Suite (WhatsApp, Telegram & Outlook)',
        year: '2026',
        status: PROJECT_STATUS.LOCAL,
        featured: false,
        domains: Object.freeze([
          DOMAIN_KEYS.N8N,
          DOMAIN_KEYS.AGENTS,
          DOMAIN_KEYS.LLM,
          DOMAIN_KEYS.RAG,
          DOMAIN_KEYS.BACKEND,
        ]),
        summary:
          'Collection of n8n multi-agent orchestrators processing Voice, Text, and Image inputs with MCP tool routing across WhatsApp, Telegram, and Outlook plus a FastAPI support backend.',
        problem:
          'Real-world customer support spans voice notes, screenshots, email threads, and backend order lookups that single-prompt text bots cannot reliably orchestrate.',
        metrics: Object.freeze([
          'Voice + Text + Image',
          'MCP Tool Routing',
          'Evolution API Gateway',
        ]),
        architecture: Object.freeze([
          'WhatsApp (self-hosted Evolution API) and Telegram multi-agent workflows combining audio transcription, image understanding, and MCP tool-server routing.',
          'Outlook Email and Calendar multi-agent automation workflow for scheduling and inbox triage.',
          'Companion Dockerized FastAPI + PostgreSQL customer support backend featuring bilingual fallback responses, order ownership checks, complaint ticketing, and TF-IDF sparse retrieval.',
          'Stored locally inside D:\\Ai\\Projects_N8N and D:\\Ai\\Evolution_Api_N8N; prime candidate for sanitized public repository release.',
        ]),
        stack: Object.freeze([
          'n8n',
          'MCP',
          'Evolution API',
          'FastAPI',
          'PostgreSQL',
          'Docker',
          'TF-IDF',
          'Pytest',
        ]),
        links: Object.freeze({}),
      }),
      Object.freeze({
        id: 'beltone-mwvrp-hackathon',
        title: 'Beltone AI Hackathon — Multi-Warehouse Vehicle Routing',
        year: '2025',
        status: PROJECT_STATUS.GITHUB,
        featured: false,
        domains: Object.freeze([DOMAIN_KEYS.ML, DOMAIN_KEYS.BACKEND]),
        summary:
          'Ranked 36th of 1,200+ teams (Top 3%) solving the Multi-Warehouse Vehicle Routing Problem (MWVRP) during a 48-hour AI engineering sprint.',
        problem:
          'Assigning orders across multiple capacity- and stock-constrained warehouses while minimizing delivery travel distance requires fast graph-routing heuristics.',
        metrics: Object.freeze([
          'Top 3% (36 / 1,200+ Teams)',
          '3,400+ Participants',
          '48-Hour Sprint',
        ]),
        architecture: Object.freeze([
          "Applied Dijkstra's shortest-path algorithm across the delivery network graph to compute exact travel costs.",
          'Engineered greedy distance- and inventory-aware warehouse assignment paired with route construction heuristics.',
          'Validated throughput and route validity constraints under strict competition runtime limits.',
        ]),
        stack: Object.freeze(['Python', 'Graph Algorithms', 'Dijkstra', 'Optimization', 'Heuristics']),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/Beltone-AI-Hackathon-2nd-Edition',
        }),
      }),
      Object.freeze({
        id: 'nyc-taxi-trip-duration',
        title: 'NYC Taxi Trip Duration Predictor & Route Map',
        year: '2025',
        status: PROJECT_STATUS.GITHUB,
        featured: false,
        domains: Object.freeze([DOMAIN_KEYS.ML, DOMAIN_KEYS.BACKEND]),
        summary:
          'End-to-end tabular regression pipeline benchmarking RandomForest vs. XGBoost with an interactive Streamlit NYC pickup/dropoff duration map.',
        problem:
          'Predicting urban trip durations accurately demands capturing nonlinear geospatial, distance, and temporal traffic signals rather than naive straight-line estimates.',
        metrics: Object.freeze([
          '0.47672 Kaggle RMSLE',
          'XGBoost vs. RandomForest',
          'Interactive NYC Map',
        ]),
        architecture: Object.freeze([
          'Full ML lifecycle covering exploratory data analysis, deep outlier cleaning, geospatial/temporal feature engineering, and validation splits.',
          'Benchmarked RandomForestRegressor against tuned XGBoostRegressor using RMSE, R², and Kaggle RMSLE scoring.',
          'Packaged inference inside an interactive Streamlit map application allowing users to click pickup and dropoff points for instant duration prediction.',
        ]),
        stack: Object.freeze(['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'Streamlit']),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/ML_Model-taxiTrip_Duration',
        }),
      }),
      Object.freeze({
        id: 'credit-card-fraud-detection',
        title: 'Credit Card Fraud Detection Ensemble',
        year: '2025',
        status: PROJECT_STATUS.GITHUB,
        featured: false,
        domains: Object.freeze([DOMAIN_KEYS.ML]),
        summary:
          'Imbalanced binary classification pipeline using SMOTE oversampling, class-weighted XGBoost, and a Voting Classifier ensemble optimizing precision-recall.',
        problem:
          'Extreme class imbalance causes standard classifiers to miss fraudulent transactions while inflating headline accuracy.',
        metrics: Object.freeze([
          'SMOTE Balancing',
          '4 Baseline Models',
          'Voting Classifier Ensemble',
        ]),
        architecture: Object.freeze([
          'Benchmarked class-weighted XGBoost alongside Logistic Regression, Decision Tree, Random Forest, and SVM baselines.',
          'Applied SMOTE synthetic minority oversampling strictly to improve minority-class recall for fraud events.',
          'Combined Logistic Regression and Random Forest in a Voting Classifier ensemble to balance precision and recall.',
        ]),
        stack: Object.freeze(['Python', 'Scikit-learn', 'XGBoost', 'SMOTE', 'Jupyter']),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/ML_Model-Credit-Card-Fraud-Detection',
        }),
      }),
      Object.freeze({
        id: 'pytorch-cnn-and-mini-rag',
        title: 'PyTorch CNN Architecture & Dockerized Mini-RAG Engine',
        year: '2025',
        status: PROJECT_STATUS.GITHUB,
        featured: false,
        domains: Object.freeze([
          DOMAIN_KEYS.DL,
          DOMAIN_KEYS.CV,
          DOMAIN_KEYS.RAG,
          DOMAIN_KEYS.BACKEND,
        ]),
        summary:
          'From-scratch PyTorch ConvNet with tensor-shape tracing on MNIST paired with a containerized FastAPI + MongoDB production RAG backend foundation.',
        problem:
          'Strong AI engineering blends low-level neural architecture fluency with clean containerized service scaffolding for document retrieval APIs.',
        metrics: Object.freeze([
          '60,000 MNIST Images',
          'From-Scratch ConvNet',
          'FastAPI + MongoDB RAG',
        ]),
        architecture: Object.freeze([
          'Implemented Conv2D -> ReLU -> MaxPool -> Flatten -> 2x FC layers in PyTorch with full batch-level tensor shape tracking across 938 batches per epoch.',
          'Companion Mini-RAG service (D:\\Ai\\Mini_RAG) structured into FastAPI controllers, helpers, and routes backed by Docker Compose MongoDB.',
        ]),
        stack: Object.freeze(['Python', 'PyTorch', 'FastAPI', 'MongoDB', 'Docker', 'CNN']),
        links: Object.freeze({
          github: 'https://github.com/anastamer872004/CNN_architecture_implementation',
        }),
      }),
    ]);
  }
}
