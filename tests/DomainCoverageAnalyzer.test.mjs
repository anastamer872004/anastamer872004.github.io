import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DOMAIN_KEYS, REQUIRED_DOMAIN_COUNT } from '../src/constants/PortfolioConstants.js';
import { DomainCoverageAnalyzer } from '../src/domain/DomainCoverageAnalyzer.js';
import { DomainSkillCatalog } from '../src/domain/DomainSkillCatalog.js';
import { PortfolioValidationError } from '../src/domain/PortfolioErrors.js';
import { ProjectShowcaseCatalog } from '../src/domain/ProjectShowcaseCatalog.js';

describe('DomainCoverageAnalyzer', () => {
  const domainCatalog = new DomainSkillCatalog();
  const projectCatalog = new ProjectShowcaseCatalog();
  const analyzer = new DomainCoverageAnalyzer(domainCatalog, projectCatalog);

  it('defines exactly all nine required AI engineering pillars', () => {
    const expectedKeys = Object.values(DOMAIN_KEYS).sort();
    const actualKeys = domainCatalog.getAllDomains().map((domain) => domain.key).sort();
    assert.equal(actualKeys.length, REQUIRED_DOMAIN_COUNT);
    assert.deepEqual(actualKeys, expectedKeys);
  });

  it('maps at least one verified project to every required pillar', () => {
    assert.equal(analyzer.hasFullNineDomainCoverage(), true);
    analyzer.getDomainCoverageSummary().forEach((entry) => {
      assert.ok(entry.projectCount >= 1, `Expected >= 1 project for pillar ${entry.domain.key}`);
      assert.notEqual(entry.strength, 'missing');
    });
  });

  it('tracks live production project counts accurately across pillars', () => {
    const summary = analyzer.getDomainCoverageSummary();
    const ragEntry = summary.find((entry) => entry.domain.key === DOMAIN_KEYS.RAG);
    const cvEntry = summary.find((entry) => entry.domain.key === DOMAIN_KEYS.CV);
    assert.ok(ragEntry && ragEntry.liveCount >= 2);
    assert.ok(cvEntry && cvEntry.liveCount >= 2);
  });

  it('throws PortfolioValidationError when constructed without required catalogs', () => {
    assert.throws(() => new DomainCoverageAnalyzer(null, projectCatalog), PortfolioValidationError);
    assert.throws(() => new DomainCoverageAnalyzer(domainCatalog, null), PortfolioValidationError);
  });
});
