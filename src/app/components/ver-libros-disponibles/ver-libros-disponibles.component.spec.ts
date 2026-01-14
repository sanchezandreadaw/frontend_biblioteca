import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerLibrosDisponiblesComponent } from './ver-libros-disponibles.component';

describe('VerLibrosDisponiblesComponent', () => {
  let component: VerLibrosDisponiblesComponent;
  let fixture: ComponentFixture<VerLibrosDisponiblesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerLibrosDisponiblesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VerLibrosDisponiblesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
