import { FILTER_ALL } from '../constants/PortfolioConstants.js';
import { DomainCoverageAnalyzer } from '../domain/DomainCoverageAnalyzer.js';
import { DomainSkillCatalog } from '../domain/DomainSkillCatalog.js';
import { EngineerProfileManifest } from '../domain/EngineerProfileManifest.js';
import { ProjectFilterEngine } from '../domain/ProjectFilterEngine.js';
import { ProjectShowcaseCatalog } from '../domain/ProjectShowcaseCatalog.js';
import { ClipboardNotificationService } from '../services/ClipboardNotificationService.js';
import { ThemePreferenceService } from '../services/ThemePreferenceService.js';
import { CaseStudyModalController } from './CaseStudyModalController.js';
import { DomElementBuilder } from './DomElementBuilder.js';
import { NavigationController } from './NavigationController.js';
import { ProfileSectionRenderer } from './ProfileSectionRenderer.js';
import { ProjectGridRenderer } from './ProjectGridRenderer.js';

/**
 * Composition root orchestrating portfolio catalogs, services, state, and UI renderers.
 */
export class PortfolioApplication {
  /**
   * Initializes dependencies and initial filter state.
   */
  constructor() {
    this.builder = new DomElementBuilder();
    this.manifest = new EngineerProfileManifest();
    this.domainCatalog = new DomainSkillCatalog();
    this.projectCatalog = new ProjectShowcaseCatalog();
    this.coverageAnalyzer = new DomainCoverageAnalyzer(this.domainCatalog, this.projectCatalog);
    this.filterEngine = new ProjectFilterEngine(this.domainCatalog);
    this.themeService = new ThemePreferenceService(document);
    this.clipboardService = new ClipboardNotificationService(document.getElementById('toastBanner'));
    this.modalController = new CaseStudyModalController({
      builder: this.builder,
      domainCatalog: this.domainCatalog,
    });
    this.navigationController = new NavigationController(this.themeService);
    this.profileRenderer = new ProfileSectionRenderer({
      builder: this.builder,
      manifest: this.manifest,
      coverageAnalyzer: this.coverageAnalyzer,
      clipboardService: this.clipboardService,
    });
    this.projectRenderer = new ProjectGridRenderer({
      builder: this.builder,
      domainCatalog: this.domainCatalog,
    });
    this.filterState = { domainKey: FILTER_ALL, status: FILTER_ALL, searchTerm: '' };
  }

  /**
   * Boots the portfolio interface with graceful error handling.
   */
  start() {
    try {
      this.navigationController.initialize();
      this.profileRenderer.renderHeroDetails();
      this.profileRenderer.renderCredentials();
      this.profileRenderer.renderContactCards();
      this.bindSearchControl();
      this.renderInteractiveSections();
    } catch (error) {
      this.renderFatalFallback(error);
    }
  }

  /**
   * Wires the live search input box to project filtering.
   */
  bindSearchControl() {
    const searchInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById('projectSearchInput')
    );
    searchInput?.addEventListener('input', (event) => {
      const target = /** @type {HTMLInputElement} */ (event.target);
      this.filterState.searchTerm = target.value;
      this.renderInteractiveSections();
    });
  }

  /**
   * Updates the active domain filter and scrolls smoothly to projects when triggered from capability cards.
   * @param {string} domainKey - Selected domain key or FILTER_ALL.
   * @param {boolean} [shouldScroll] - Whether to scroll to the projects section.
   */
  selectDomain(domainKey, shouldScroll = false) {
    this.filterState.domainKey =
      this.filterState.domainKey === domainKey && shouldScroll ? FILTER_ALL : domainKey;
    this.renderInteractiveSections();
    if (shouldScroll) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /**
   * Resets all active filters and clears the search input.
   */
  resetFilters() {
    this.filterState = { domainKey: FILTER_ALL, status: FILTER_ALL, searchTerm: '' };
    const searchInput = /** @type {HTMLInputElement | null} */ (
      document.getElementById('projectSearchInput')
    );
    if (searchInput) {
      searchInput.value = '';
    }
    this.renderInteractiveSections();
  }

  /**
   * Re-renders domain matrix highlights, filter pills, and filtered project cards.
   */
  renderInteractiveSections() {
    const allProjects = this.projectCatalog.getAllProjects();
    const filtered = this.filterEngine.filterProjects(allProjects, this.filterState);
    this.profileRenderer.renderDomainMatrix(this.filterState.domainKey, (key) =>
      this.selectDomain(key, true)
    );
    this.projectRenderer.renderDomainFilterPills(this.filterState.domainKey, (key) =>
      this.selectDomain(key, false)
    );
    this.projectRenderer.renderStatusFilterPills(this.filterState.status, (status) => {
      this.filterState.status = status;
      this.renderInteractiveSections();
    });
    this.projectRenderer.renderProjects(filtered, allProjects.length, {
      onInspect: (project, trigger) => this.modalController.open(project, trigger),
      onReset: () => this.resetFilters(),
    });
  }

  /**
   * Displays a visible error banner if initialization fails unexpectedly.
   * @param {unknown} error - Caught initialization error.
   */
  renderFatalFallback(error) {
    const main = document.querySelector('main');
    if (!main) {
      return;
    }
    const message = error instanceof Error ? error.message : 'Unexpected initialization failure.';
    const banner = this.builder.createElement('div', {
      className: 'container error-banner',
      text: `Portfolio failed to initialize: ${message}`,
      attributes: { role: 'alert' },
    });
    main.prepend(banner);
  }
}
