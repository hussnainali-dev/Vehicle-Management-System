import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { AdvertisementCategoryService } from '../../core/services/pakclassified/advertisementcategory.service';
import { AdvertisementCategory } from '../../core/models/pakclassified/advertisementcategories.modal';

const DEFAULT_AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">' +
      '<rect width="36" height="36" fill="#e2e8f0"/>' +
      '<circle cx="18" cy="14" r="6" fill="#94a3b8"/>' +
      '<path d="M5 34c1-8 7-11 13-11s12 3 13 11z" fill="#94a3b8"/></svg>'
  );

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  authService = inject(AuthService);
  private cateService = inject(AdvertisementCategoryService);

  cate = signal<AdvertisementCategory[]>([]);
  isScrolled = signal(false);
  menuOpen = signal(false); // mobile menu card
  catOpen = signal(false);  // categories dropdown

  get userImage(): string {
    return this.authService.getUserFromStorage()?.image || DEFAULT_AVATAR;
  }

  ngOnInit() {
    this.cateService.getAll().subscribe({
      next: (data) => this.cate.set(data),
      error: (err) =>
        console.error('Error during fetching navbar category list:', err),
    });
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
    if (!this.menuOpen()) this.catOpen.set(false);
  }

  toggleCat() {
    this.catOpen.update((v) => !v);
  }

  closeAll() {
    this.menuOpen.set(false);
    this.catOpen.set(false);
  }

  // Adds a stronger shadow once the page has scrolled a little
  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 40);
  }

  // Click outside closes the dropdown / mobile menu
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const el = event.target as Element | null;
    if (this.catOpen() && !el?.closest('.pk-has-dropdown')) {
      this.catOpen.set(false);
    }
    if (this.menuOpen() && !el?.closest('.pk-nav')) {
      this.menuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeAll();
  }
}