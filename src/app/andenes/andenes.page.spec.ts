import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AndenesPage } from './andenes.page';

describe('AndenesPage', () => {
  let component: AndenesPage;
  let fixture: ComponentFixture<AndenesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AndenesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
