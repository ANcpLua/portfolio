import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideArrowUpRight, LucideDynamicIcon, LucideGitPullRequest } from '@lucide/angular';

import { upstreamContributions, type UpstreamContribution } from '../../portfolio-data';

const FADE_STEP_MS = 60;
const FADE_MAX_MS = 300;

@Component({
  selector: 'app-upstream-contributions',
  imports: [LucideDynamicIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-labelledby="upstream-contributions-heading"
      class="relative w-full pt-20 pb-8 sm:pt-28 sm:pb-12"
    >
      <div class="mx-auto w-full max-w-275 px-6 sm:px-10">
        <div class="fade-in flex flex-col items-center gap-4 pb-10 text-center sm:pb-14">
          <h2
            id="upstream-contributions-heading"
            class="text-foreground font-serif text-[2rem] leading-[1.08] font-medium tracking-tight md:text-[2.5rem] lg:text-[2.75rem]"
          >
            Upstream contributions
          </h2>
          <p
            class="text-foreground/65 max-w-[40ch] text-[17px] leading-[1.45] tracking-tight sm:text-[19px]"
          >
            Selected pull requests merged outside my own repositories.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          @for (item of items; track item.id; let index = $index) {
            <a
              [href]="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="fade-in focus-ring group block rounded-3xl"
              [style.--fade-delay]="delay(index) + 'ms'"
            >
              <article
                class="project-card border-foreground/8 bg-background flex h-full cursor-pointer flex-col gap-3.5 rounded-3xl border p-5 sm:p-6"
              >
                <header class="flex items-center gap-2.5">
                  <span
                    class="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                  >
                    <svg
                      [lucideIcon]="icons.PullRequest"
                      class="text-foreground h-3.5 w-3.5"
                      aria-hidden="true"
                    ></svg>
                  </span>
                  <span
                    class="text-foreground truncate font-mono text-sm font-medium tracking-tight"
                  >
                    {{ item.org }}/{{ item.repo }}#{{ item.number }}
                  </span>
                  <svg
                    [lucideIcon]="icons.ArrowUpRight"
                    class="text-foreground/40 ml-auto h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  ></svg>
                </header>

                <p class="text-foreground/55 font-mono text-[12px] tracking-tight">
                  {{ item.constraint }}
                </p>

                <div class="flex flex-col gap-2">
                  <h3
                    class="text-foreground text-[18px] leading-[1.25] font-medium tracking-tight sm:text-[19px]"
                  >
                    {{ item.title }}
                  </h3>
                  <p
                    class="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]"
                  >
                    {{ item.impact }}
                  </p>
                </div>

                <p class="text-foreground/50 mt-auto pt-1 font-mono text-[12px] tracking-tight">
                  {{ formatTags(item) }}
                </p>
              </article>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class UpstreamContributionsComponent {
  protected readonly icons = {
    ArrowUpRight: LucideArrowUpRight,
    PullRequest: LucideGitPullRequest,
  };
  protected readonly items = upstreamContributions;

  protected delay(index: number): number {
    return Math.min(index * FADE_STEP_MS, FADE_MAX_MS);
  }

  protected formatTags(item: UpstreamContribution): string {
    return item.tags.join(' · ');
  }
}
