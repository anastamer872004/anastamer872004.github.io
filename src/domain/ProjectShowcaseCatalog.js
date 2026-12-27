import { AppliedProjectRecords } from './AppliedProjectRecords.js';
import { FlagshipProjectRecords } from './FlagshipProjectRecords.js';

/**
 * Composed catalog of all verified portfolio projects across GitHub, Hugging Face, and local labs.
 */
export class ProjectShowcaseCatalog {
  /**
   * Creates the project catalog composing flagship and applied project record providers.
   * @param {FlagshipProjectRecords} [flagshipProvider] - Provider for featured projects.
   * @param {AppliedProjectRecords} [appliedProvider] - Provider for applied/ML/lab projects.
   */
  constructor(
    flagshipProvider = new FlagshipProjectRecords(),
    appliedProvider = new AppliedProjectRecords()
  ) {
    this.projects = Object.freeze([
      ...flagshipProvider.getRecords(),
      ...appliedProvider.getRecords(),
    ]);
  }

  /**
   * Returns all verified portfolio projects.
   * @returns {ReadonlyArray<Readonly<Record<string, unknown>>>}
   */
  getAllProjects() {
    return this.projects;
  }

  /**
   * Returns only projects marked as featured.
   * @returns {Array<Readonly<Record<string, unknown>>>}
   */
  getFeaturedProjects() {
    return this.projects.filter((project) => project.featured === true);
  }

  /**
   * Finds a project by its unique identifier.
   * @param {string} projectId - Project slug identifier.
   * @returns {Readonly<Record<string, unknown>> | null}
   */
  getProjectById(projectId) {
    if (!projectId) {
      return null;
    }
    return this.projects.find((project) => project.id === projectId) ?? null;
  }
}
