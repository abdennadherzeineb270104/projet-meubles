import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeubleEditComponent } from './meuble-edit.component';

describe('MeubleEditComponent', () => {
  let component: MeubleEditComponent;
  let fixture: ComponentFixture<MeubleEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MeubleEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeubleEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
