import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EdituserModal } from './edituser-modal';

describe('EdituserModal', () => {
  let component: EdituserModal;
  let fixture: ComponentFixture<EdituserModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EdituserModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EdituserModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
