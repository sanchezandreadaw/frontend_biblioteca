import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisSancionesComponent } from './mis-sanciones.component';

describe('MisSancionesComponent', () => {
  let component: MisSancionesComponent;
  let fixture: ComponentFixture<MisSancionesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisSancionesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MisSancionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
