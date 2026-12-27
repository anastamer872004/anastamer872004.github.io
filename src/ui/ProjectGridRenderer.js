import {
  FILTER_ALL,
  PROJECT_STATUS,
  STATUS_LABELS,
} from '../constants/PortfolioConstants.js';

/**
 * Renders domain/status filter controls and the interactive grid of AI engineering projects.
 */
export class ProjectGridRenderer {
  /**
   * Creates a project grid renderer.
   * @param {{builder: import('./DomElementBuilder.js').DomElementBuilder, domainCatalog: import('../domain/DomainSkillCatalog.js').DomainSkillCatalog}} deps - Injected dependencies.
   */
  constructor({ builder, domainCatalog }) {
    this.builder = builder;
    this.domainCatalog = domainCatalog;
  }

  /**
   * Renders domain filter pills into the toolbar.
   * @param {string} activeDomainKey - Active domain key or FILTER_ALL.
   * @param {(domainKey: string) => void} onSelectDomain - Selection callback.
   */
  renderDomainFilterPills(activeDomainKey, onSelectDomain) {
    const container = document.getElementById('domainFilterPills');
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    const items = [
      { key: FILTER_ALL, label: 'All 9 Pillars' },
      ...this.domainCatalog.getAllDomains().map((d) => ({ key: d.key, label: d.shortLabel })),
    ];
    items.forEach((item) => {
      container.appendChild(this.buildFilterPill(item.label, item.key === activeDomainKey, () => onSelectDomain(item.key)));
    });
  }

  /**
   * Renders status filter pills into the toolbar.
   * @param {string} activeStatus - Active status or FILTER_ALL.
   * @param {(status: string) => void} onSelectStatus - Selection callback.
   */
  renderStatusFilterPills(activeStatus, onSelectStatus) {
    const container = document.getElementById('statusFilterPills');
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    const items = [
      { key: FILTER_ALL, label: 'All Statuses' },
      { key: PROJECT_STATUS.LIVE, label: 'Live Production' },
      { key: PROJECT_STATUS.GITHUB, label: 'GitHub Repo' },
      { key: PROJECT_STATUS.LOCAL, label: 'Local Lab' },
    ];
    items.forEach((item) => {
      container.appendChild(this.buildFilterPill(item.label, item.key === activeStatus, () => onSelectStatus(item.key)));
    });
  }

  /**
   * Renders filtered project cards and updates the visible result counter.
   * @param {Array<object>} filteredProjects - Projects matching active filters.
   * @param {number} totalCount - Total catalog size.
   * @param {{onInspect: (project: object, trigger: HTMLElement) => void, onReset: () => void}} handlers - Card callbacks.
   */
  renderProjects(filteredProjects, totalCount, handlers) {
    const grid = document.getElementById('projectsGrid');
    const counter = document.getElementById('projectsResultMeta');
    if (counter) {
      counter.textContent = `Showing ${filteredProjects.length} of ${totalCount} verified projects`;
    }
    if (!grid) {
      return;
    }
    this.builder.clearElement(grid);
    if (filteredProjects.length === 0) {
      grid.appendChild(this.buildEmptyState(handlers.onReset));
      return;
    }
    filteredProjects.forEach((project) => {
      grid.appendChild(this.buildProjectCard(project, handlers.onInspect));
    });
  }

  /**
   * Builds a single filter pill button.
   * @param {string} label - Pill text.
   * @param {boolean} isActive - Active state flag.
   * @param {() => void} onClick - Click handler.
   * @returns {HTMLButtonElement}
   */
  buildFilterPill(label, isActive, onClick) {
    const pill = /** @type {HTMLButtonElement} */ (
      this.builder.createElement('button', {
        className: isActive ? 'filter-pill is-active' : 'filter-pill',
        text: label,
        attributes: { type: 'button', 'aria-pressed': String(isActive) },
      })
    );
    pill.addEventListener('click', onClick);
    return pill;
  }

  /**
   * Builds a complete project showcase card element.
   * @param {object} project - Project record.
   * @param {(project: object, trigger: HTMLElement) => void} onInspect - Modal trigger callback.
   * @returns {HTMLElement}
   */
  buildProjectCard(project, onInspect) {
    const card = this.builder.createElement('article', { className: 'project-card' });
    card.appendChild(this.buildCardHeader(project));
    card.appendChild(this.builder.createElement('h3', { className: 'project-title', text: project.title }));
    card.appendChild(this.builder.createElement('p', { className: 'project-summary', text: project.summary }));
    card.appendChild(this.buildDomainTags(project.domains));
    card.appendChild(this.buildMetricsRow(project.metrics.slice(0, 3)));
    card.appendChild(this.buildCardActions(project, onInspect));
    return card;
  }

  /**
   * Builds the status badge and year row for a project card.
   * @param {object} project - Project record.
   * @returns {HTMLDivElement}
   */
  buildCardHeader(project) {
    const header = /** @type {HTMLDivElement} */ (this.builder.createElement('div', { className: 'project-card-head' }));
    const statusLabel = STATUS_LABELS[project.status] ?? project.status;
    header.appendChild(this.builder.createBadge(statusLabel, `status-badge status-${project.status}`));
    header.appendChild(this.builder.createElement('span', { className: 'project-year', text: project.year }));
    return header;
  }

  /**
   * Builds domain tag chips for a project card.
   * @param {ReadonlyArray<string>} domainKeys - Domain keys mapped to the project.
   * @returns {HTMLDivElement}
   */
  buildDomainTags(domainKeys) {
    const list = /** @type {HTMLDivElement} */ (this.builder.createElement('div', { className: 'chip-list' }));
    domainKeys.forEach((key) => {
      const domain = this.domainCatalog.getDomainByKey(key);
      list.appendChild(this.builder.createBadge(domain ? domain.shortLabel : key, 'chip chip-domain'));
    });
    return list;
  }

  /**
   * Builds compact highlight metric chips.
   * @param {ReadonlyArray<string>} metrics - Verified metrics array.
   * @returns {HTMLDivElement}
   */
  buildMetricsRow(metrics) {
    const row = /** @type {HTMLDivElement} */ (this.builder.createElement('div', { className: 'project-metrics' }));
    metrics.forEach((metric) => row.appendChild(this.builder.createBadge(metric, 'metric-chip')));
    return row;
  }

  /**
   * Builds action buttons and verified links for a project card.
   * @param {object} project - Project record.
   * @param {(project: object, trigger: HTMLElement) => void} onInspect - Modal open callback.
   * @returns {HTMLDivElement}
   */
  buildCardActions(project, onInspect) {
    const actions = /** @type {HTMLDivElement} */ (this.builder.createElement('div', { className: 'project-actions' }));
    const inspectBtn = this.builder.createElement('button', {
      className: 'project-action-btn project-action-primary',
      text: 'Architecture',
      attributes: { type: 'button' },
    });
    inspectBtn.addEventListener('click', () => onInspect(project, inspectBtn));
    actions.appendChild(inspectBtn);

    if (project.links?.demo) {
      actions.appendChild(this.builder.createLink('Live Demo', project.links.demo, 'project-action-btn', true));
    }
    if (project.links?.github) {
      actions.appendChild(this.builder.createLink('GitHub', project.links.github, 'project-action-btn', true));
    }
    return actions;
  }

  /**
   * Builds the empty search/filter recovery state.
   * @param {() => void} onReset - Filter reset handler.
   * @returns {HTMLDivElement}
   */
  buildEmptyState(onReset) {
    const box = /** @type {HTMLDivElement} */ (this.builder.createElement('div', { className: 'empty-state' }));
    box.appendChild(this.builder.createElement('h3', { className: 'project-title', text: 'No matching projects found' }));
    box.appendChild(
      this.builder.createElement('p', {
        className: 'section-subtitle',
        text: 'Try clearing the search query or switching back to all nine AI pillars.',
      })
    );
    const resetBtn = this.builder.createElement('button', {
      className: 'btn btn-primary',
      text: 'Reset Filters',
      attributes: { type: 'button' },
    });
    resetBtn.addEventListener('click', onReset);
    box.appendChild(resetBtn);
    return box;
  }
}
