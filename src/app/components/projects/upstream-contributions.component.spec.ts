import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { upstreamContributions } from '../../portfolio-data';
import { UpstreamContributionsComponent } from './upstream-contributions.component';

describe('UpstreamContributionsComponent', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('renders the heading and one external link card per upstream contribution', () => {
    const fixture = TestBed.createComponent(UpstreamContributionsComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const heading = host.querySelector('h2');
    expect(heading?.textContent?.trim()).toBe('Upstream contributions');

    const links = Array.from(host.querySelectorAll('a'));
    expect(links).toHaveLength(upstreamContributions.length);

    for (let i = 0; i < upstreamContributions.length; i++) {
      const item = upstreamContributions[i];
      const link = links[i];
      expect(link.getAttribute('href')).toBe(item.url);
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.textContent).toContain(`${item.org}/${item.repo}#${item.number}`);
      expect(link.textContent).toContain(item.constraint);
      expect(link.textContent).toContain(item.title);
    }
  });
});
