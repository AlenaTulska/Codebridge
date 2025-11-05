import { TestBed } from '@angular/core/testing';
import { Homepage } from './homepage/homepage';

describe('Homepage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homepage],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(Homepage);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(Homepage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, Codebridge');
  });
});
