import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ContactCardComponent } from '../components/contact/contact-card.component';
import { ProjectsComponent } from '../components/projects/projects.component';
import { UpstreamContributionsComponent } from '../components/projects/upstream-contributions.component';

@Component({
  selector: 'app-projects-page',
  imports: [ContactCardComponent, ProjectsComponent, UpstreamContributionsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main id="main-content" tabindex="-1" class="flex flex-1 flex-col">
      <section class="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
        <div class="fade-in flex flex-col items-center gap-5 text-center">
          <h1
            class="text-foreground font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight md:text-[3.25rem] lg:text-[3.75rem]"
          >
            My recent work
          </h1>
          <p
            class="text-foreground/65 max-w-[33ch] text-[20px] leading-[1.4] tracking-tight sm:text-[22px]"
          >
            Newest work first. Earlier projects follow.
          </p>
        </div>
      </section>
      <app-projects />
      <app-upstream-contributions />
      <app-contact-card />
      <div class="h-12 sm:h-16"></div>
    </main>
  `,
})
export class ProjectsPageComponent {}
