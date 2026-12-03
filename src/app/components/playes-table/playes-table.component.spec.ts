import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayesTableComponent } from './playes-table.component';

describe('PlayesTableComponent', () => {
  let component: PlayesTableComponent;
  let fixture: ComponentFixture<PlayesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayesTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayesTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
