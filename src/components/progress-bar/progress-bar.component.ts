import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.css'
})
export class ProgressBarComponent implements OnInit {
  widths = [
    { current: 0, target: 0 },
    { current: 0, target: 25 },
    { current: 0, target: 50 },
    { current: 0, target: 75 },
    { current: 0, target: 100 }
  ];

  ngOnInit(): void {

    // Initialize all bars at 0
    this.widths.forEach((bar, index) => {
      setTimeout(() => {
        bar.current = bar.target;
      }, 100 * index);
    })

    
  }
  width = signal(0);


  increase() {
    this.width.update((w) => Math.min(w + 1, 100));
  }
  decrease() {
    this.width.update((w) => Math.max(w - 1, 0));
  }
}
