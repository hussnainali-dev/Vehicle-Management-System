import { Component} from '@angular/core';
import { LoadingService } from '../../core/services/common/loading/loading.service';
import { CommonModule } from "@angular/common";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import {OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { DOCUMENT } from '@angular/common';


@Component({
  standalone: true,
  selector: 'app-page-loader',
  imports: [CommonModule],
  templateUrl: './page-loader.html',
  styleUrl: './page-loader.css'
})
export class PageLoader {
  
  public loadingService = inject(LoadingService);
  private document = inject(DOCUMENT);
  private sub?: Subscription;

  isLoading = false;

  ngOnInit() {
    this.sub = this.loadingService.isLoading$.subscribe(val => {
      this.isLoading = val;
    });

    // Move host element outside app-root (directly under body)
    const host = (this.document.querySelector('app-loading-overlay') as HTMLElement);
    if (host) {
      this.document.body.appendChild(host);
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
  
}
