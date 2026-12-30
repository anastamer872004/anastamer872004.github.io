import { AVATAR_URL, CV_ASSET_PATH } from '../constants/PortfolioConstants.js';

/**
 * Verified profile manifest for Anas Tamer Mahmoud sourced from CVs, GitHub, and Hugging Face.
 */
export class EngineerProfileManifest {
  /**
   * Returns core identity and contact fields.
   * @returns {Readonly<Record<string, string>>}
   */
  getIdentity() {
    return Object.freeze({
      fullName: 'Anas Tamer Mahmoud',
      shortName: 'Anas Tamer',
      initials: 'AT',
      role: 'AI & Backend Software Engineer',
      location: 'Cairo, Egypt',
      email: 'anastamer872004@gmail.com',
      phone: '+20-1152930564',
      availability: 'Open to AI Engineering, LLM & Backend Roles',
      summary:
        'B.S. in Computer Science (Zagazig University) building production LLM applications, Hybrid RAG engines, multi-agent n8n orchestrations, Computer Vision & Deep Learning pipelines, and observable, load-tested FastAPI/PostgreSQL/Redis backends.',
      avatarUrl: AVATAR_URL,
      cvPath: CV_ASSET_PATH,
    });
  }

  /**
   * Returns verified public developer and competition links.
   * @returns {ReadonlyArray<Readonly<{id: string, label: string, url: string}>>}
   */
  getSocialLinks() {
    return Object.freeze([
      Object.freeze({ id: 'github', label: 'GitHub', url: 'https://github.com/anastamer872004' }),
      Object.freeze({
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/anas-tamer-086821267',
      }),
      Object.freeze({
        id: 'huggingface',
        label: 'Hugging Face',
        url: 'https://huggingface.co/AnasTamer',
      }),
      Object.freeze({ id: 'kaggle', label: 'Kaggle', url: 'https://www.kaggle.com/anastamer87' }),
      Object.freeze({
        id: 'codeforces',
        label: 'Codeforces',
        url: 'https://codeforces.com/profile/Anas_Tamer',
      }),
    ]);
  }

  /**
   * Returns verified headline impact metrics for the hero strip.
   * @returns {ReadonlyArray<Readonly<{value: string, label: string}>>}
   */
  getHeadlineMetrics() {
    return Object.freeze([
      Object.freeze({ value: '9 / 9', label: 'AI Engineering Pillars Covered' }),
      Object.freeze({ value: '1.00', label: 'OmniClinic RAG Recall@3 & MRR' }),
      Object.freeze({ value: 'Top 3%', label: 'Beltone AI Hackathon (36 / 1,200+)' }),
      Object.freeze({ value: '24+', label: 'Live & Modular n8n Workflows' }),
    ]);
  }

  /**
   * Returns concise telemetry rows displayed on the hero profile card.
   * @returns {ReadonlyArray<Readonly<{label: string, value: string}>>}
   */
  getTelemetryRows() {
    return Object.freeze([
      Object.freeze({ label: 'LOCATION', value: 'Cairo, Egypt' }),
      Object.freeze({ label: 'DEGREE', value: 'B.S. CS · GPA 3.3 / 4.0' }),
      Object.freeze({ label: 'LANGUAGES', value: 'Python · C++ · SQL · TS' }),
      Object.freeze({ label: 'LIVE DEMOS', value: '3 HF Spaces + Railway API' }),
    ]);
  }

  /**
   * Returns verified experience and internship entries.
   * @returns {ReadonlyArray<Readonly<{period: string, title: string, organization: string, highlights: ReadonlyArray<string>}>>}
   */
  getTimelineEntries() {
    return Object.freeze([
      Object.freeze({
        period: 'Jun 2024 – Sep 2024',
        title: 'Backend .NET Intern',
        organization: 'Information Technology Institute (ITI) · Egypt',
        highlights: Object.freeze([
          'Completed 150 hours of intensive training in ASP.NET Core, Entity Framework, and RESTful API design.',
          'Applied SOLID principles and OOP design patterns to build structured, maintainable backend systems.',
        ]),
      }),
      Object.freeze({
        period: 'Oct 2022 – Jun 2026',
        title: 'B.S. in Computer Science (GPA: 3.3 / 4.0)',
        organization: 'Zagazig University · Zagazig, Egypt',
        highlights: Object.freeze([
          'Relevant coursework: Machine Learning, Deep Learning, Reinforcement Learning, AI, Data Structures & Algorithms, OOP, Databases, OS, Computer Networks, Big Data, Statistics.',
          'Senior Graduation Project: AI-Powered Forensic Suite combining CV, Deep Learning, DNA phenotyping, and PubMed-grounded RAG.',
        ]),
      }),
    ]);
  }

  /**
   * Returns verified hackathon and competitive programming achievements.
   * @returns {ReadonlyArray<Readonly<{period: string, title: string, organization: string, highlights: ReadonlyArray<string>, linkUrl?: string}>>}
   */
  getAchievements() {
    return Object.freeze([
      Object.freeze({
        period: '2025',
        title: 'Ranked 36th / 1,200+ Teams (Top 3%)',
        organization: 'Beltone AI Hackathon – 2nd Edition (3,400+ participants)',
        linkUrl: 'https://github.com/anastamer872004/Beltone-AI-Hackathon-2nd-Edition',
        highlights: Object.freeze([
          'Solved the Multi-Warehouse Vehicle Routing Problem (MWVRP) within a 48-hour sprint.',
          "Combined Dijkstra's shortest-path algorithm with greedy distance- and inventory-aware route assignment.",
        ]),
      }),
      Object.freeze({
        period: '4+ Years',
        title: 'Competitive Programming — Codeforces Pupil',
        organization: 'Algorithmic Problem Solving',
        linkUrl: 'https://codeforces.com/profile/Anas_Tamer',
        highlights: Object.freeze([
          'Consistent practice in graphs, dynamic programming, greedy optimization, and C++ STL performance.',
        ]),
      }),
    ]);
  }
}
