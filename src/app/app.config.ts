import {
  APP_INITIALIZER,
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { MARKED_EXTENSIONS, provideMarkdown } from 'ngx-markdown';

import { routes } from './app.routes';
import { wikiLinkExtension } from './pages/notes/wiki-links';
import { highlightCode, initShiki } from './shared/syntax-highlight';

/**
 * Synchronous marked renderer extension that replaces code fences with Shiki HTML.
 * Stays synchronous because the highlighter is pre-loaded via APP_INITIALIZER.
 */
const shikiCodeExtension = {
  renderer: {
    code({ text, lang }: { text: string; lang?: string }): string {
      return highlightCode(text, lang);
    },
  },
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: APP_INITIALIZER,
      useFactory: () => initShiki,
      multi: true,
    },
    provideMarkdown({
      markedExtensions: [
        {
          provide: MARKED_EXTENSIONS,
          useValue: shikiCodeExtension,
          multi: true,
        },
        {
          provide: MARKED_EXTENSIONS,
          useValue: wikiLinkExtension,
          multi: true,
        },
      ],
    }),
  ],
};
