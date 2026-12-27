/**
 * Core domain keys representing the nine required AI Engineering pillars.
 * @type {Readonly<Record<string, string>>}
 */
export const DOMAIN_KEYS = Object.freeze({
  ML: 'ml',
  DL: 'dl',
  N8N: 'n8n',
  RAG: 'rag',
  BACKEND: 'backend',
  CV: 'cv',
  NLP: 'nlp',
  AGENTS: 'agents',
  LLM: 'llm',
});

/**
 * Valid project publication statuses.
 * @type {Readonly<Record<string, string>>}
 */
export const PROJECT_STATUS = Object.freeze({
  LIVE: 'live',
  GITHUB: 'github',
  LOCAL: 'local',
});

/**
 * Human-readable labels for each project publication status.
 * @type {Readonly<Record<string, string>>}
 */
export const STATUS_LABELS = Object.freeze({
  live: 'Live Production',
  github: 'GitHub Repo',
  local: 'Local D:\\Ai Lab',
});

/**
 * Filter sentinel representing no active filter constraint.
 * @type {string}
 */
export const FILTER_ALL = 'all';

/**
 * Supported visual themes.
 * @type {Readonly<Record<string, string>>}
 */
export const THEME_MODES = Object.freeze({
  DARK: 'dark',
  LIGHT: 'light',
});

/**
 * Browser storage keys used by portfolio services.
 * @type {Readonly<Record<string, string>>}
 */
export const STORAGE_KEYS = Object.freeze({
  THEME: 'anas_portfolio_theme_preference',
});

/**
 * Default toast notification visibility duration in milliseconds.
 * @type {number}
 */
export const TOAST_DURATION_MS = 2800;

/**
 * Required number of AI engineering domains covered by the portfolio.
 * @type {number}
 */
export const REQUIRED_DOMAIN_COUNT = 9;

/**
 * Default avatar image URL and fallback initials.
 * @type {string}
 */
export const AVATAR_URL = 'https://avatars.githubusercontent.com/u/137773822?v=4';

/**
 * Relative path to the bundled CV PDF inside the portfolio assets directory.
 * @type {string}
 */
export const CV_ASSET_PATH = './assets/Anas_Tamer_AI_Engineer_CV.pdf';

/**
 * Thresholds for domain coverage strength classification.
 * @type {Readonly<{STRONG: number, MODERATE: number}>}
 */
export const COVERAGE_THRESHOLDS = Object.freeze({
  STRONG: 3,
  MODERATE: 2,
});
