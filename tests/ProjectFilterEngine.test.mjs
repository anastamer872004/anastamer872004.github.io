import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DOMAIN_KEYS, FILTER_ALL, PROJECT_STATUS } from '../src/constants/PortfolioConstants.js';
import { DomainSkillCatalog } from '../src/domain/DomainSkillCatalog.js';
import { PortfolioValidationError } from '../src/domain/PortfolioErrors.js';
import { ProjectFilterEngine } from '../src/domain/ProjectFilterEngine.js';
import { ProjectShowcaseCatalog } from '../src/domain/ProjectShowcaseCatalog.js';

describe('ProjectFilterEngine', () => {
  const domainCatalog = new DomainSkillCatalog();
  const projects = [...new ProjectShowcaseCatalog().getAllProjects()];
  const engine = new ProjectFilterEngine(domainCatalog);

  it('returns all projects when no filter constraints are active', () => {
    const result = engine.filterProjects(projects, {
      domainKey: FILTER_ALL,
      status: FILTER_ALL,
      searchTerm: '',
    });
    assert.equal(result.length, projects.length);
  });

  it('filters matching projects for every single one of the nine domain keys', () => {
    Object.values(DOMAIN_KEYS).forEach((domainKey) => {
      const matched = engine.filterProjects(projects, { domainKey });
      assert.ok(matched.length >= 1, `Expected match for ${domainKey}`);
      assert.ok(matched.every((project) => project.domains.includes(domainKey)));
    });
  });

  it('filters accurately by publication status', () => {
    const liveProjects = engine.filterProjects(projects, { status: PROJECT_STATUS.LIVE });
    const localProjects = engine.filterProjects(projects, { status: PROJECT_STATUS.LOCAL });
    const githubProjects = engine.filterProjects(projects, { status: PROJECT_STATUS.GITHUB });
    assert.equal(liveProjects.length, 3);
    assert.equal(localProjects.length, 2);
    assert.equal(githubProjects.length, 7);
  });

  it('supports case-insensitive keyword search across stack, metrics, and architecture', () => {
    assert.equal(engine.filterProjects(projects, { searchTerm: 'pgvector' })[0].id, 'omniclinic-ai');
    assert.equal(engine.filterProjects(projects, { searchTerm: 'LSTM' })[0].id, 'volleyball-activity-recognition');
    assert.equal(engine.filterProjects(projects, { searchTerm: 'SHA-256' })[0].id, 'n8n-b2b-sales-engine');
    assert.equal(engine.filterProjects(projects, { searchTerm: 'smote' })[0].id, 'credit-card-fraud-detection');
    assert.ok(
      engine.filterProjects(projects, { searchTerm: 'Reciprocal Rank Fusion' }).some((p) => p.id === 'n8n-production-hybrid-rag')
    );
    assert.equal(engine.filterProjects(projects, { searchTerm: '3-Tier RBAC' })[0].id, 'n8n-production-hybrid-rag');
    assert.equal(engine.filterProjects(projects, { searchTerm: 'LLM-as-a-Judge' })[0].id, 'n8n-enterprise-agentic-rag');
    assert.equal(engine.filterProjects(projects, { searchTerm: 'Text-to-SQL' })[0].id, 'n8n-text-to-sql-guardrails');
  });

  it('combines domain, status, and keyword filters and handles zero matches', () => {
    const combined = engine.filterProjects(projects, {
      domainKey: DOMAIN_KEYS.N8N,
      status: PROJECT_STATUS.LOCAL,
      searchTerm: 'notion',
    });
    assert.equal(combined.length, 1);
    assert.equal(combined[0].id, 'n8n-b2b-sales-engine');

    const empty = engine.filterProjects(projects, { searchTerm: 'nonexistent-quantum-compiler' });
    assert.equal(empty.length, 0);
  });

  it('validates input boundaries and throws PortfolioValidationError on malformed inputs', () => {
    assert.throws(() => engine.filterProjects(null, {}), PortfolioValidationError);
    assert.throws(() => engine.filterProjects(projects, { searchTerm: 42 }), PortfolioValidationError);
  });
});
