import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { highlightCode } from '../syntax-highlight';

@Component({
  selector: 'app-code-snippet',
  templateUrl: './code-snippet.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class CodeSnippet {
  readonly code = input.required<string>();
  readonly language = input<string>('plaintext');

  private readonly sanitizer = inject(DomSanitizer);

  readonly html = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(highlightCode(this.code(), this.language())),
  );
}
