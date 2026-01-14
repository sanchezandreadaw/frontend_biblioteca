import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedirLibroComponent } from './pedir-libro.component';

describe('PedirLibroComponent', () => {
  let component: PedirLibroComponent;
  let fixture: ComponentFixture<PedirLibroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedirLibroComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PedirLibroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
