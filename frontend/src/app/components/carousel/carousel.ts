import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
  inject
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Slide {
  video: string;
  heading: string;
  accent: string;
  subtitle: string;
}

@Component({
  standalone: true,
  selector: 'app-carousel',
  imports: [RouterLink],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css'
})
export class Carousel implements AfterViewInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  @ViewChildren('slideVideo')
  videoRefs!: QueryList<ElementRef<HTMLVideoElement>>;

  /** Time each slide stays on screen (the progress bar runs for this long). */
  readonly autoplayMs = 6000;

  /** Change these to your real routes. */
  readonly browseLink = '/PakClassified/cars';
  readonly sellLink = '/PakClassified/sell';

  slides: Slide[] = [
    {
      video: '/video/Carousel1.mp4',
      heading: 'Shift Into Gear',
      accent: 'With PakClassified',
      subtitle: 'Buy • Sell • Compare — All in One Place'
    },
    {
      video: '/video/Carousel2.mp4',
      heading: 'Your Car,',
      accent: 'Your Choice',
      subtitle: 'Verified Listings • Fair Prices • Genuine Buyers'
    },
    {
      video: '/video/Carousel3.mp4',
      heading: 'Drive Smarter',
      accent: 'Trade Confidently',
      subtitle: "Pakistan's Most Trusted Car Marketplace"
    }
  ];

  current = 0;

  private pauseTimer?: ReturnType<typeof setTimeout>;
  private touchStartX = 0;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.videoRefs.forEach(ref => {
      const v = ref.nativeElement;
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
    });

    this.syncVideos();
  }

  /* ---------- navigation ---------- */
  next(): void {
    this.goTo(this.current + 1);
  }

  prev(): void {
    this.goTo(this.current - 1);
  }

  goTo(index: number): void {
    const total = this.slides.length;
    const target = ((index % total) + total) % total;
    if (target === this.current) return;

    this.current = target;
    this.syncVideos();
  }

  /** Called when the active progress bar finishes = time for the next slide. */
  onProgressEnd(): void {
    this.next();
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].clientX;
  }

  onTouchEnd(event: TouchEvent): void {
    const dx = event.changedTouches[0].clientX - this.touchStartX;
    if (Math.abs(dx) < 50) return;
    dx < 0 ? this.next() : this.prev();
  }

  pad(n: number): string {
    return n.toString().padStart(2, '0');
  }

  /* ---------- video control ---------- */
private syncVideos(): void {
  if (!isPlatformBrowser(this.platformId) || !this.videoRefs) return;

  const active = this.videoRefs.get(this.current)?.nativeElement;
  active?.play().catch(err =>
    console.warn('Video could not play:', active.currentSrc || active.src, err)
  );

  clearTimeout(this.pauseTimer);
  this.pauseTimer = setTimeout(() => {
    this.videoRefs.forEach((ref, i) => {
      if (i === this.current) return;
      const v = ref.nativeElement;
      v.pause();
      v.currentTime = 0; // rewind while hidden, so no visible stutter
    });
  }, 1000);
}

  ngOnDestroy(): void {
    clearTimeout(this.pauseTimer);
    this.videoRefs?.forEach(ref => ref.nativeElement.pause());
  }
}