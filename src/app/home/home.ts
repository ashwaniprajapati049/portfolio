import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit, OnDestroy {

  isVisible = false;
  profileHovered = false;

  currentSubtitle = '';
  cursorVisible = true;

  private animationObserver!: IntersectionObserver;
  private typingInterval: any;
  private cursorInterval: any;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.observeHero();
    this.startTyping();
    this.startCursorBlink();
  }

  ngOnDestroy() {
    clearInterval(this.typingInterval);
    clearInterval(this.cursorInterval);
    this.animationObserver?.disconnect();
  }

  private observeHero() {
    this.animationObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        this.isVisible = true;
        this.animationObserver.disconnect();
      }
    }, { threshold: 0.2 });

    this.animationObserver.observe(this.el.nativeElement);
  }

  private startTyping() {
    const subtitles = [
      'Junior Software Developer',
      

    ];

    let index = 0;
    let char = 0;
    let deleting = false;

    this.typingInterval = setInterval(() => {
      const text = subtitles[index];

      if (!deleting) {
        this.currentSubtitle = text.slice(0, ++char);
        if (char === text.length) {
          deleting = true;
          setTimeout(() => {}, 1200);
        }
      } else {
        this.currentSubtitle = text.slice(0, --char);
        if (char === 0) {
          deleting = false;
          index = (index + 1) % subtitles.length;
        }
      }
    }, 100);
  }

  private startCursorBlink() {
    this.cursorInterval = setInterval(() => {
      this.cursorVisible = !this.cursorVisible;
    }, 500);
  }

  get showCursor() {
    return this.cursorVisible && this.isVisible;
  }

  scrollToProjects() {
    document.getElementById('projects')
      ?.scrollIntoView({ behavior: 'smooth' });
  }
}
