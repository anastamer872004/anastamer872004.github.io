import { STATUS_LABELS } from '../constants/PortfolioConstants.js';

/**
 * Controls the accessible project architecture case-study modal overlay.
 */
export class CaseStudyModalController {
  /**
   * Creates a case-study modal controller.
   * @param {{builder: import('./DomElementBuilder.js').DomElementBuilder, domainCatalog: import('../domain/DomainSkillCatalog.js').DomainSkillCatalog}} deps - Injected dependencies.
   */
  constructor({ builder, domainCatalog }) {
    this.builder = builder;
    this.domainCatalog = domainCatalog;
    this.backdrop = document.getElementById('caseStudyModal');
    this.bodyContainer = document.getElementById('modalBodyContent');
    this.titleElement = document.getElementById('modalProjectTitle');
    this.badgeElement = document.getElementById('modalStatusBadge');
    this.closeButton = document.getElementById('modalCloseBtn');
    this.lastFocusedTrigger = null;
    this.bindEvents();
  }

  /**
   * Attaches close button, backdrop click, and Escape key listeners.
   */
  bindEvents() {
    if (!this.backdrop) {
      return;
    }
    this.closeButton?.addEventListener('click', () => this.close());
    this.backdrop.addEventListener('click', (event) => {
      if (event.target === this.backdrop) {
        this.close();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !this.backdrop.hidden) {
        this.close();
      }
    });
  }

  /**
   * Populates and opens the modal for a given project record.
   * @param {object} project - Project record to display.
   * @param {HTMLElement | null} [trigger] - Element that opened the modal for focus return.
   */
  open(project, trigger = null) {
    if (!this.backdrop || !this.bodyContainer || !project) {
      return;
    }
    this.lastFocusedTrigger = trigger;
    if (this.titleElement) {
      this.titleElement.textContent = project.title;
    }
    if (this.badgeElement) {
      this.badgeElement.textContent = STATUS_LABELS[project.status] ?? project.status;
      this.badgeElement.className = `status-badge status-${project.status}`;
    }
    this.renderBody(project);
    this.backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    this.closeButton?.focus();
  }

  /**
   * Closes the modal and restores keyboard focus to the triggering control.
   */
  close() {
    if (!this.backdrop || this.backdrop.hidden) {
      return;
    }
    this.backdrop.hidden = true;
    document.body.style.overflow = '';
    this.lastFocusedTrigger?.focus();
    this.lastFocusedTrigger = null;
  }

  /**
   * Builds problem statement, metrics, architecture bullets, stack chips, and links.
   * @param {object} project - Project record.
   */
  renderBody(project) {
    this.builder.clearElement(this.bodyContainer);
    this.appendParagraphSection('Engineering Problem', project.problem);
    this.appendMetricsSection(project.metrics);
    this.appendListSection('System Architecture & Execution', project.architecture);
    this.appendChipsSection('Tech Stack & Domains', project);
    this.appendLinksSection(project.links ?? {});
  }

  /**
   * Appends a labeled prose section to the modal body.
   * @param {string} heading - Section label.
   * @param {string} text - Paragraph body.
   */
  appendParagraphSection(heading, text) {
    const section = this.builder.createElement('section');
    section.appendChild(this.builder.createElement('h4', { className: 'modal-section-heading', text: heading }));
    section.appendChild(this.builder.createElement('p', { className: 'section-subtitle', text }));
    this.bodyContainer.appendChild(section);
  }

  /**
   * Appends a responsive metrics grid to the modal body.
   * @param {ReadonlyArray<string>} metrics - Metrics array.
   */
  appendMetricsSection(metrics) {
    const section = this.builder.createElement('section');
    section.appendChild(this.builder.createElement('h4', { className: 'modal-section-heading', text: 'Verified Outcomes' }));
    const grid = this.builder.createElement('div', { className: 'modal-metrics-grid' });
    metrics.forEach((metric) => {
      grid.appendChild(this.builder.createElement('div', { className: 'modal-metric-box', text: metric }));
    });
    section.appendChild(grid);
    this.bodyContainer.appendChild(section);
  }

  /**
   * Appends a bulleted architecture list to the modal body.
   * @param {string} heading - Section heading.
   * @param {ReadonlyArray<string>} items - Architecture highlights.
   */
  appendListSection(heading, items) {
    const section = this.builder.createElement('section');
    section.appendChild(this.builder.createElement('h4', { className: 'modal-section-heading', text: heading }));
    const list = this.builder.createElement('ul', { className: 'modal-list' });
    items.forEach((item) => list.appendChild(this.builder.createElement('li', { text: item })));
    section.appendChild(list);
    this.bodyContainer.appendChild(section);
  }

  /**
   * Appends domain tags and technology stack chips to the modal body.
   * @param {string} heading - Section heading.
   * @param {object} project - Project record.
   */
  appendChipsSection(heading, project) {
    const section = this.builder.createElement('section');
    section.appendChild(this.builder.createElement('h4', { className: 'modal-section-heading', text: heading }));
    const list = this.builder.createElement('div', { className: 'chip-list' });
    (project.domains ?? []).forEach((key) => {
      const domain = this.domainCatalog.getDomainByKey(key);
      list.appendChild(this.builder.createBadge(domain ? domain.label : key, 'chip chip-domain'));
    });
    (project.stack ?? []).forEach((tech) => {
      list.appendChild(this.builder.createBadge(tech, 'chip'));
    });
    section.appendChild(list);
    this.bodyContainer.appendChild(section);
  }

  /**
   * Appends verified external action links or a local-lab note.
   * @param {Record<string, string>} links - Project link dictionary.
   */
  appendLinksSection(links) {
    const row = this.builder.createElement('div', { className: 'modal-links' });
    if (links.demo) {
      row.appendChild(this.builder.createLink('Open Live Demo ↗', links.demo, 'btn btn-primary', true));
    }
    if (links.github) {
      row.appendChild(this.builder.createLink('View Source on GitHub ↗', links.github, 'btn btn-secondary', true));
    }
    if (links.api) {
      row.appendChild(this.builder.createLink('Live Production API ↗', links.api, 'btn btn-secondary', true));
    }
    if (!links.demo && !links.github && !links.api) {
      row.appendChild(
        this.builder.createElement('span', {
          className: 'results-meta',
          text: 'Local D:\\Ai engineering project — ready to publish as a sanitized public GitHub repository.',
        })
      );
    }
    this.bodyContainer.appendChild(row);
  }
}
