import { describe, expect, it } from 'vitest';

import {
  educationEntries,
  experienceEntries,
  projects,
  skills,
  stackChips,
  upstreamContributions,
} from './portfolio-data';

describe('portfolio content', () => {
  it('keeps the routed portfolio sections populated', () => {
    expect(projects.length).toBeGreaterThanOrEqual(6);
    expect(upstreamContributions.length).toBeGreaterThanOrEqual(6);
    expect(experienceEntries.length).toBeGreaterThanOrEqual(2);
    expect(educationEntries.length).toBeGreaterThanOrEqual(2);
    expect(skills).toContain('React');
    expect(stackChips.some((chip) => chip.label === '.NET')).toBe(true);
  });

  it('gives every project an icon, a link, and accessible text', () => {
    for (const project of projects) {
      expect(project.icon).toBeDefined();
      expect(project.url).toMatch(/^https?:\/\//);
      expect(project.title.length).toBeGreaterThan(8);
      expect(project.description.length).toBeGreaterThan(8);
    }
  });

  it('keeps ANcpLua.BitNet metadata accurate for BitNet b1.58 IChatClient', () => {
    const bitnet = projects.find((project) => project.id === 'bitnet');
    expect(bitnet).toBeDefined();
    expect(bitnet?.name).toBe('ANcpLua.BitNet');
    expect(bitnet?.title).toContain('BitNet');
    expect(bitnet?.title).toContain('IChatClient');
    expect(bitnet?.meta).toContain('Microsoft.Extensions.AI');
    expect(bitnet?.title).not.toMatch(/PDF/i);
    expect(bitnet?.meta).not.toMatch(/PDF/i);
  });

  it('validates upstream contributions have unique IDs, valid PR URLs, and non-empty fields', () => {
    const ids = new Set<string>();
    for (const item of upstreamContributions) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.org.trim().length).toBeGreaterThan(0);
      expect(item.repo.trim().length).toBeGreaterThan(0);
      expect(item.number).toBeGreaterThan(0);
      expect(item.url).toBe(`https://github.com/${item.org}/${item.repo}/pull/${item.number}`);
      expect(item.title.trim().length).toBeGreaterThan(8);
      expect(item.constraint.trim().length).toBeGreaterThan(3);
      expect(item.impact.trim().length).toBeGreaterThan(16);
      expect(item.tags.length).toBeGreaterThan(0);
      for (const tag of item.tags) {
        expect(tag.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
