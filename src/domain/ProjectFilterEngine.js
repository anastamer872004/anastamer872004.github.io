import { FILTER_ALL } from '../constants/PortfolioConstants.js';
import { PortfolioValidationError } from './PortfolioErrors.js';

/**
 * Filters portfolio projects by domain pillar, publication status, and free-text query.
 */
export class ProjectFilterEngine {
  /**
   * Creates a filter engine with an optional domain catalog for label matching.
   * @param {import('./DomainSkillCatalog.js').DomainSkillCatalog} [domainCatalog] - Domain definitions.
   */
  constructor(domainCatalog = null) {
    this.domainCatalog = domainCatalog;
  }

  /**
   * Filters a project list against domain, status, and keyword criteria.
   * @param {ReadonlyArray<object>} projects - Candidate project collection.
   * @param {{domainKey?: string, status?: string, searchTerm?: string}} [criteria] - Filter criteria.
   * @returns {Array<object>}
   */
  filterProjects(projects, criteria = {}) {
    if (!Array.isArray(projects)) {
      throw new PortfolioValidationError('Projects input must be an array.');
    }
    const domainKey = criteria.domainKey ?? FILTER_ALL;
    const status = criteria.status ?? FILTER_ALL;
    const normalizedQuery = this.normalizeQuery(criteria.searchTerm);

    return projects.filter((project) => {
      if (!this.matchesDomain(project, domainKey)) {
        return false;
      }
      if (!this.matchesStatus(project, status)) {
        return false;
      }
      return this.matchesQuery(project, normalizedQuery);
    });
  }

  /**
   * Checks whether a project includes the selected domain key.
   * @param {object} project - Project record.
   * @param {string} domainKey - Active domain filter or FILTER_ALL.
   * @returns {boolean}
   */
  matchesDomain(project, domainKey) {
    if (domainKey === FILTER_ALL) {
      return true;
    }
    return Array.isArray(project.domains) && project.domains.includes(domainKey);
  }

  /**
   * Checks whether a project matches the selected publication status.
   * @param {object} project - Project record.
   * @param {string} status - Active status filter or FILTER_ALL.
   * @returns {boolean}
   */
  matchesStatus(project, status) {
    if (status === FILTER_ALL) {
      return true;
    }
    return project.status === status;
  }

  /**
   * Checks whether a project's searchable text contains the normalized query.
   * @param {object} project - Project record.
   * @param {string} normalizedQuery - Lowercase trimmed search query.
   * @returns {boolean}
   */
  matchesQuery(project, normalizedQuery) {
    if (!normalizedQuery) {
      return true;
    }
    return this.buildSearchCorpus(project).includes(normalizedQuery);
  }

  /**
   * Normalizes a raw search term into lowercase trimmed text.
   * @param {unknown} searchTerm - Raw user query input.
   * @returns {string}
   */
  normalizeQuery(searchTerm) {
    if (searchTerm === undefined || searchTerm === null) {
      return '';
    }
    if (typeof searchTerm !== 'string') {
      throw new PortfolioValidationError('Search term must be a string.');
    }
    return searchTerm.trim().toLowerCase();
  }

  /**
   * Concatenates searchable fields of a project into a single lowercase corpus.
   * @param {object} project - Project record.
   * @returns {string}
   */
  buildSearchCorpus(project) {
    const domainLabels = this.resolveDomainLabels(project.domains ?? []);
    const fragments = [
      project.title ?? '',
      project.summary ?? '',
      project.problem ?? '',
      ...(project.metrics ?? []),
      ...(project.stack ?? []),
      ...(project.architecture ?? []),
      ...domainLabels,
    ];
    return fragments.join(' ').toLowerCase();
  }

  /**
   * Resolves canonical domain keys into searchable labels.
   * @param {ReadonlyArray<string>} domainKeys - Domain keys mapped to a project.
   * @returns {Array<string>}
   */
  resolveDomainLabels(domainKeys) {
    if (!this.domainCatalog) {
      return [...domainKeys];
    }
    return domainKeys.flatMap((key) => {
      const domain = this.domainCatalog.getDomainByKey(key);
      return domain ? [key, domain.label, domain.shortLabel] : [key];
    });
  }
}
