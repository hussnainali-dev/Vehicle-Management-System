import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdpostPage } from './adpost-page';

describe('AdpostPage', () => {
  let component: AdpostPage;
  let fixture: ComponentFixture<AdpostPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdpostPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdpostPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
