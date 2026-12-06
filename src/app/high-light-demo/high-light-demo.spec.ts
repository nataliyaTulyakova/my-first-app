import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HighLightDemo } from './high-light-demo';

describe('HighLightDemo', () => {
  let component: HighLightDemo;
  let fixture: ComponentFixture<HighLightDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HighLightDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(HighLightDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
