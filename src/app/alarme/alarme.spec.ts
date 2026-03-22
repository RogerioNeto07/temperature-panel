import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlarmeComponent } from './alarme';

describe('Alarme', () => {
  let component: AlarmeComponent;
  let fixture: ComponentFixture<AlarmeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlarmeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlarmeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
