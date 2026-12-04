import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchresultPost } from './searchresult-post';

describe('SearchresultPost', () => {
  let component: SearchresultPost;
  let fixture: ComponentFixture<SearchresultPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchresultPost]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchresultPost);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
