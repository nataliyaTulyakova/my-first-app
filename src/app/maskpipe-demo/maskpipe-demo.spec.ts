import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MaskpipeDemo } from './maskpipe-demo';

describe('MaskpipeDemo', () => {
  let component: MaskpipeDemo;
  let fixture: ComponentFixture<MaskpipeDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaskpipeDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(MaskpipeDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
