import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { CodeSnippet } from '../../../../shared/code-snippet/code-snippet';
import { ApiTesterStore } from '../../api-tester.store';
import {
  BODY_VIEWS,
  type BodyView,
  detectBodyView,
  formatBody,
  languageForView,
} from './response-body-view';

type ResponseSection = 'BODY' | 'HEADERS';

@Component({
  selector: 'app-response-panel',
  imports: [CodeSnippet],
  templateUrl: './response-panel.html',
  styles: `
    :host {
      display: none;
    }

    @media (min-width: 1024px) {
      :host {
        display: contents;
      }
    }
  `,
})
export class ResponsePanel {
  readonly store = inject(ApiTesterStore);
  readonly bodyViews = BODY_VIEWS;
  readonly activeSection = signal<ResponseSection>('BODY');
  readonly execution = computed(() => this.store.activeExecution());
  readonly activeRequestType = computed(() => this.store.activeRequest()?.request.type ?? null);
  readonly response = computed(() => {
    const execution = this.execution();
    return execution.status === 'SUCCESS' ? execution.response : null;
  });
  readonly errorMessage = computed(() => {
    const execution = this.execution();
    return execution.status === 'ERROR' ? execution.error : '';
  });
  readonly graphQLErrors = computed(() => {
    const response = this.response();
    return response?.protocol === 'GRAPHQL' ? response.graphQLErrors : [];
  });

  readonly defaultBodyView = computed<BodyView>(() => {
    const response = this.response();
    if (!response) {
      return 'RAW';
    }

    return detectBodyView(response.contentType, response.body);
  });

  readonly selectedBodyView = linkedSignal(() => this.defaultBodyView());

  readonly formattedBody = computed(() => {
    const response = this.response();
    if (!response) {
      return '';
    }

    return formatBody(response.body, this.selectedBodyView());
  });

  readonly bodyLanguage = computed(() => languageForView(this.selectedBodyView()));

  selectSection(section: ResponseSection): void {
    this.activeSection.set(section);
  }

  selectBodyView(view: BodyView): void {
    this.selectedBodyView.set(view);
  }

  statusClass(status: number, hasGraphQLErrors = false): string {
    if (hasGraphQLErrors) {
      return 'text-error';
    }
    if (status >= 200 && status < 300) {
      return 'text-tertiary';
    }
    if (status >= 400) {
      return 'text-error';
    }
    return 'text-secondary';
  }

  formatDuration(durationMs: number): string {
    return durationMs < 1000
      ? `${Math.round(durationMs)} ms`
      : `${(durationMs / 1000).toFixed(2)} s`;
  }

  formatBytes(bytes: number): string {
    if (bytes < 1024) {
      return `${bytes} B`;
    }
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  async copyBody(): Promise<void> {
    const body = this.formattedBody();
    if (body && navigator.clipboard) {
      await navigator.clipboard.writeText(body);
    }
  }
}
