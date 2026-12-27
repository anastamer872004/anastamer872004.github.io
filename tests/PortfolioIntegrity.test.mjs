import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DOMAIN_KEYS, PROJECT_STATUS } from '../src/constants/PortfolioConstants.js';
import { EngineerProfileManifest } from '../src/domain/EngineerProfileManifest.js';
import { ProjectShowcaseCatalog } from '../src/domain/ProjectShowcaseCatalog.js';

describe('Portfolio Data Integrity', () => {
  const validDomainKeys = new Set(Object.values(DOMAIN_KEYS));
  const validStatuses = new Set(Object.values(PROJECT_STATUS));
  const projects = new ProjectShowcaseCatalog().getAllProjects();
  const manifest = new EngineerProfileManifest();

  it('ensures every project has a unique id, valid status, valid domains, and complete details', () => {
    const seenIds = new Set();
    projects.forEach((project) => {
      assert.ok(project.id && !seenIds.has(project.id), `Duplicate or missing id: ${project.id}`);
      seenIds.add(project.id);
      assert.ok(project.title.length > 5);
      assert.ok(project.summary.length > 20);
      assert.ok(project.problem.length > 20);
      assert.ok(validStatuses.has(project.status), `Invalid status: ${project.status}`);
      assert.ok(project.domains.length >= 1);
      project.domains.forEach((key) => {
        assert.ok(validDomainKeys.has(key), `Unknown domain key ${key} in ${project.id}`);
      });
      assert.ok(project.metrics.length >= 2);
      assert.ok(project.architecture.length >= 2);
      assert.ok(project.stack.length >= 3);
    });
  });

  it('ensures every external project URL uses https protocol', () => {
    projects.forEach((project) => {
      Object.values(project.links ?? {}).forEach((url) => {
        assert.match(url, /^https:\/\//, `Expected https URL in ${project.id}, got ${url}`);
      });
    });
  });

  it('verifies EngineerProfileManifest contains expected social links and CV asset path', () => {
    const identity = manifest.getIdentity();
    assert.equal(identity.email, 'anastamer872004@gmail.com');
    assert.equal(identity.cvPath, './assets/Anas_Tamer_AI_Engineer_CV.pdf');
    const linkIds = manifest.getSocialLinks().map((link) => link.id);
    assert.deepEqual(linkIds, ['github', 'linkedin', 'huggingface', 'kaggle', 'codeforces']);
    manifest.getSocialLinks().forEach((link) => {
      assert.match(link.url, /^https:\/\//);
    });
  });
});
