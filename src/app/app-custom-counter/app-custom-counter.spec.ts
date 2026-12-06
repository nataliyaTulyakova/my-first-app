import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppCustomCounter } from './app-custom-counter';

describe('AppCustomCounter', () => {
  let component: AppCustomCounter;
  let fixture: ComponentFixture<AppCustomCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppCustomCounter],
    }).compileComponents();

    fixture = TestBed.createComponent(AppCustomCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
