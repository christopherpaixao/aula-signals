import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaExemploComponent } from './tela-exemplo.component';

describe('TelaExemploComponent', () => {
  let component: TelaExemploComponent;
  let fixture: ComponentFixture<TelaExemploComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelaExemploComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelaExemploComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
