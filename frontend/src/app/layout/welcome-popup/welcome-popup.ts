import {
  Component,
  DestroyRef,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
  signal
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

type PopupView = 'welcome' | 'auth';
type AuthMode = 'login' | 'register';

@Component({
  standalone: true,
  selector: 'app-welcome-popup',
  imports: [ReactiveFormsModule],
  templateUrl: './welcome-popup.html',
  styleUrl: './welcome-popup.css'
})
export class WelcomePopup implements OnInit {
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);

  /** true = show on every reload (testing). false = once per browser tab. */
  private readonly devAlwaysShow = true;
  private readonly popupKey = 'pakclassified_welcome_popup_shown';

  showPopup = signal(false);
  view = signal<PopupView>('welcome');
  authMode = signal<AuthMode>('login');
  isLoggedIn = signal(false);

  loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  registerForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor() {
    this.destroyRef.onDestroy(() => this.unlockScroll());
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.isLoggedIn.set(!!this.authService.isLoggedIn());

    if (!this.devAlwaysShow && this.alreadyShown()) return;

    const timer = setTimeout(() => this.open(), 500);
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }

  /* ---------- open / close ---------- */
  private open(): void {
    this.showPopup.set(true);
    this.lockScroll();
    try {
      sessionStorage.setItem(this.popupKey, 'true');
    } catch {
      /* storage blocked: popup will simply show again next load */
    }
  }

  closePopup(): void {
    this.showPopup.set(false);
    this.view.set('welcome');
    this.unlockScroll();
  }

  closeOnOutsideClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closePopup();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showPopup()) this.closePopup();
  }

  /* ---------- view switching ---------- */
  openAuth(mode: AuthMode): void {
    this.authMode.set(mode);
    this.view.set('auth');
  }

  backToWelcome(): void {
    this.view.set('welcome');
  }

  setAuthMode(mode: AuthMode): void {
    this.authMode.set(mode);
  }

  /* ---------- form submit ---------- */
  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    // TODO: connect your real login, for example:
    // this.authService.login(this.loginForm.getRawValue()).subscribe(() => {
    //   this.isLoggedIn.set(true);
    //   this.view.set('welcome');
    // });

    this.loginForm.reset();
  }

  onRegister(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    // TODO: connect your real register API, then flip to Sign In:
    // this.authService.register(this.registerForm.getRawValue()).subscribe(() => {
    //   this.setAuthMode('login');
    // });

    this.registerForm.reset();
    this.setAuthMode('login');
  }

  /* ---------- helpers ---------- */
  private alreadyShown(): boolean {
    try {
      return !!sessionStorage.getItem(this.popupKey);
    } catch {
      return false;
    }
  }

  private lockScroll(): void {
    this.document.body.style.overflow = 'hidden';
  }

  private unlockScroll(): void {
    if (this.document?.body) this.document.body.style.overflow = '';
  }
}