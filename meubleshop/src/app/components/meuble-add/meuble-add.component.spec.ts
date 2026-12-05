import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeubleAddComponent } from './meuble-add.component';

describe('MeubleAddComponent', () => {
  let component: MeubleAddComponent;
  let fixture: ComponentFixture<MeubleAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MeubleAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeubleAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
