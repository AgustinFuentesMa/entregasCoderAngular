import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuariosManagement } from './usuarios-management';

describe('UsuariosManagement', () => {
  let component: UsuariosManagement;
  let fixture: ComponentFixture<UsuariosManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuariosManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuariosManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
