import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestPost } from './latest-post';

describe('LatestPost', () => {
  let component: LatestPost;
  let fixture: ComponentFixture<LatestPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestPost]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatestPost);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
