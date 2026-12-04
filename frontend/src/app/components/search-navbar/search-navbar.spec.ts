import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchNavbar } from './search-navbar';

describe('SearchNavbar', () => {
  let component: SearchNavbar;
  let fixture: ComponentFixture<SearchNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
