import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeSnippet } from './code-snippet';

describe('CodeSnippet', () => {
  let fixture: ComponentFixture<CodeSnippet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeSnippet],
    }).compileComponents();

    fixture = TestBed.createComponent(CodeSnippet);
    fixture.componentRef.setInput('code', '{ "ok": true }');
    fixture.componentRef.setInput('language', 'json');
    fixture.detectChanges();
  });

  it('renders the provided source', () => {
    expect(fixture.nativeElement.textContent).toContain('{ "ok": true }');
  });
});
