/**
 * Renders profile hero metadata, the 9-pillar capability matrix, timeline, achievements, and contact cards.
 */
export class ProfileSectionRenderer {
  /**
   * Creates a profile section renderer.
   * @param {{builder: import('./DomElementBuilder.js').DomElementBuilder, manifest: import('../domain/EngineerProfileManifest.js').EngineerProfileManifest, coverageAnalyzer: import('../domain/DomainCoverageAnalyzer.js').DomainCoverageAnalyzer, clipboardService: import('../services/ClipboardNotificationService.js').ClipboardNotificationService}} deps - Injected dependencies.
   */
  constructor({ builder, manifest, coverageAnalyzer, clipboardService }) {
    this.builder = builder;
    this.manifest = manifest;
    this.coverageAnalyzer = coverageAnalyzer;
    this.clipboardService = clipboardService;
  }

  /**
   * Renders hero social links, telemetry rows, avatar fallback, and headline metrics.
   */
  renderHeroDetails() {
    this.renderAvatar();
    this.renderSocialChips('heroSocialLinks');
    this.renderTelemetryRows('heroTelemetryList');
    this.renderHeadlineMetrics('heroMetricsStrip');
  }

  /**
   * Configures the GitHub avatar image with graceful initials fallback on load error.
   */
  renderAvatar() {
    const container = document.getElementById('heroAvatarFrame');
    if (!container) {
      return;
    }
    const identity = this.manifest.getIdentity();
    this.builder.clearElement(container);
    const img = this.builder.createElement('img', {
      attributes: { src: identity.avatarUrl, alt: `${identity.fullName} portrait`, loading: 'eager' },
    });
    img.addEventListener('error', () => {
      this.builder.clearElement(container);
      container.textContent = identity.initials;
    });
    container.appendChild(img);
  }

  /**
   * Renders verified social profile chips into the target container.
   * @param {string} containerId - DOM container ID.
   */
  renderSocialChips(containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    this.manifest.getSocialLinks().forEach((link) => {
      container.appendChild(this.builder.createLink(link.label, link.url, 'social-chip', true));
    });
  }

  /**
   * Renders concise profile telemetry rows.
   * @param {string} containerId - DOM container ID.
   */
  renderTelemetryRows(containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    this.manifest.getTelemetryRows().forEach((row) => {
      const wrapper = this.builder.createElement('div', { className: 'telemetry-row' });
      wrapper.appendChild(this.builder.createElement('span', { className: 'telemetry-label', text: row.label }));
      wrapper.appendChild(this.builder.createElement('span', { className: 'telemetry-value', text: row.value }));
      container.appendChild(wrapper);
    });
  }

  /**
   * Renders headline KPI cards across the hero metrics strip.
   * @param {string} containerId - DOM container ID.
   */
  renderHeadlineMetrics(containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    this.manifest.getHeadlineMetrics().forEach((metric) => {
      const card = this.builder.createElement('article', { className: 'metric-card' });
      card.appendChild(this.builder.createElement('div', { className: 'metric-value', text: metric.value }));
      card.appendChild(this.builder.createElement('div', { className: 'metric-label', text: metric.label }));
      container.appendChild(card);
    });
  }

  /**
   * Renders the interactive 9-pillar AI capability grid wired to project filtering.
   * @param {string} activeDomainKey - Currently selected domain key.
   * @param {(domainKey: string) => void} onSelectDomain - Callback invoked when a domain card is clicked.
   */
  renderDomainMatrix(activeDomainKey, onSelectDomain) {
    const container = document.getElementById('domainsGrid');
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    this.coverageAnalyzer.getDomainCoverageSummary().forEach((entry) => {
      container.appendChild(this.buildDomainCard(entry, activeDomainKey, onSelectDomain));
    });
  }

  /**
   * Builds a single clickable domain capability card element.
   * @param {{domain: object, projectCount: number}} entry - Domain coverage summary entry.
   * @param {string} activeDomainKey - Currently active domain key.
   * @param {(domainKey: string) => void} onSelectDomain - Selection handler.
   * @returns {HTMLButtonElement}
   */
  buildDomainCard(entry, activeDomainKey, onSelectDomain) {
    const { domain, projectCount } = entry;
    const isSelected = activeDomainKey === domain.key;
    const card = /** @type {HTMLButtonElement} */ (
      this.builder.createElement('button', {
        className: isSelected ? 'domain-card is-selected' : 'domain-card',
        attributes: { type: 'button', 'aria-pressed': String(isSelected) },
      })
    );
    const top = this.builder.createElement('div', { className: 'domain-card-top' });
    top.appendChild(this.builder.createElement('h3', { className: 'domain-title', text: domain.label }));
    const suffix = projectCount === 1 ? 'project' : 'projects';
    top.appendChild(this.builder.createBadge(`${projectCount} ${suffix}`, 'domain-count-badge'));
    card.appendChild(top);
    card.appendChild(this.builder.createElement('p', { className: 'domain-tagline', text: domain.tagline }));
    card.appendChild(this.buildSkillChipList(domain.skills));
    card.addEventListener('click', () => onSelectDomain(domain.key));
    return card;
  }

  /**
   * Builds a wrapped list of technology chips.
   * @param {ReadonlyArray<string>} skills - Skill label array.
   * @returns {HTMLDivElement}
   */
  buildSkillChipList(skills) {
    const list = /** @type {HTMLDivElement} */ (this.builder.createElement('div', { className: 'chip-list' }));
    skills.forEach((skill) => list.appendChild(this.builder.createBadge(skill, 'chip')));
    return list;
  }

  /**
   * Renders experience, education, and hackathon achievement timelines.
   */
  renderCredentials() {
    this.renderTimelineGroup('experienceTimeline', this.manifest.getTimelineEntries());
    this.renderTimelineGroup('achievementsTimeline', this.manifest.getAchievements());
  }

  /**
   * Renders a list of timeline cards into the specified container.
   * @param {string} containerId - Target container ID.
   * @param {ReadonlyArray<object>} entries - Timeline entry records.
   */
  renderTimelineGroup(containerId, entries) {
    const container = document.getElementById(containerId);
    if (!container) {
      return;
    }
    this.builder.clearElement(container);
    entries.forEach((entry) => {
      const card = this.builder.createElement('article', { className: 'timeline-card' });
      card.appendChild(this.builder.createElement('div', { className: 'timeline-meta', text: entry.period }));
      card.appendChild(this.builder.createElement('h3', { className: 'timeline-title', text: entry.title }));
      card.appendChild(this.builder.createElement('div', { className: 'timeline-org', text: entry.organization }));
      const list = this.builder.createElement('ul', { className: 'timeline-points' });
      entry.highlights.forEach((point) => list.appendChild(this.builder.createElement('li', { text: point })));
      card.appendChild(list);
      if (entry.linkUrl) {
        card.appendChild(this.builder.createLink('View Verified Reference ↗', entry.linkUrl, 'social-chip', true));
      }
      container.appendChild(card);
    });
  }

  /**
   * Renders copyable contact cards for email, phone, and CV download.
   */
  renderContactCards() {
    const container = document.getElementById('contactGrid');
    if (!container) {
      return;
    }
    const identity = this.manifest.getIdentity();
    this.builder.clearElement(container);
    container.appendChild(this.buildCopyCard('Email', identity.email, 'Copy Email'));
    container.appendChild(this.buildCopyCard('Phone / WhatsApp', identity.phone, 'Copy Phone'));
    container.appendChild(this.buildResumeCard(identity.cvPath));
  }

  /**
   * Builds a contact card with a clipboard copy button.
   * @param {string} label - Card label.
   * @param {string} value - Contact value.
   * @param {string} buttonLabel - Button caption.
   * @returns {HTMLElement}
   */
  buildCopyCard(label, value, buttonLabel) {
    const card = this.builder.createElement('article', { className: 'contact-card' });
    card.appendChild(this.builder.createElement('span', { className: 'contact-label', text: label }));
    card.appendChild(this.builder.createElement('div', { className: 'contact-value', text: value }));
    const button = this.builder.createElement('button', {
      className: 'btn btn-secondary',
      text: buttonLabel,
      attributes: { type: 'button' },
    });
    button.addEventListener('click', () => this.clipboardService.copyText(value, label));
    card.appendChild(button);
    return card;
  }

  /**
   * Builds the downloadable CV card.
   * @param {string} cvPath - Relative path to the bundled CV PDF.
   * @returns {HTMLElement}
   */
  buildResumeCard(cvPath) {
    const card = this.builder.createElement('article', { className: 'contact-card' });
    card.appendChild(this.builder.createElement('span', { className: 'contact-label', text: 'Resume / CV' }));
    card.appendChild(this.builder.createElement('div', { className: 'contact-value', text: 'Anas_Tamer_AI_Engineer_CV.pdf' }));
    const link = this.builder.createLink('Download CV PDF', cvPath, 'btn btn-primary', false);
    link.setAttribute('download', 'Anas_Tamer_AI_Engineer_CV.pdf');
    card.appendChild(link);
    return card;
  }
}
