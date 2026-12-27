import {
  COVERAGE_THRESHOLDS,
  PROJECT_STATUS,
  REQUIRED_DOMAIN_COUNT,
} from '../constants/PortfolioConstants.js';
import { PortfolioValidationError } from './PortfolioErrors.js';

/**
 * Analyzes how thoroughly portfolio projects cover the required AI engineering domains.
 */
export class DomainCoverageAnalyzer {
  /**
   * Creates a coverage analyzer with injected catalogs.
   * @param {import('./DomainSkillCatalog.js').DomainSkillCatalog} domainCatalog - Domain catalog.
   * @param {import('./ProjectShowcaseCatalog.js').ProjectShowcaseCatalog} projectCatalog - Project catalog.
   */
  constructor(domainCatalog, projectCatalog) {
    if (!domainCatalog || !projectCatalog) {
      throw new PortfolioValidationError('DomainCoverageAnalyzer requires both domain and project catalogs.');
    }
    this.domainCatalog = domainCatalog;
    this.projectCatalog = projectCatalog;
  }

  /**
   * Computes project counts, live counts, and coverage strength per domain.
   * @returns {Array<{domain: object, projectCount: number, liveCount: number, strength: string}>}
   */
  getDomainCoverageSummary() {
    const projects = this.projectCatalog.getAllProjects();
    return this.domainCatalog.getAllDomains().map((domain) => {
      const matching = projects.filter((project) => project.domains.includes(domain.key));
      const liveCount = matching.filter((project) => project.status === PROJECT_STATUS.LIVE).length;
      return {
        domain,
        projectCount: matching.length,
        liveCount,
        strength: this.classifyCoverageStrength(matching.length),
      };
    });
  }

  /**
   * Checks whether all nine required AI domains have at least one verified project.
   * @returns {boolean}
   */
  hasFullNineDomainCoverage() {
    const summary = this.getDomainCoverageSummary();
    if (summary.length !== REQUIRED_DOMAIN_COUNT) {
      return false;
    }
    return summary.every((entry) => entry.projectCount >= 1);
  }

  /**
   * Classifies coverage strength from total mapped project count.
   * @param {number} projectCount - Count of mapped projects for a domain.
   * @returns {'strong' | 'moderate' | 'focused' | 'missing'}
   */
  classifyCoverageStrength(projectCount) {
    if (projectCount >= COVERAGE_THRESHOLDS.STRONG) {
      return 'strong';
    }
    if (projectCount >= COVERAGE_THRESHOLDS.MODERATE) {
      return 'moderate';
    }
    if (projectCount === 1) {
      return 'focused';
    }
    return 'missing';
  }
}
