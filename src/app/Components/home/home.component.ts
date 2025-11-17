import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  @Output() showChange: EventEmitter<boolean> = new EventEmitter<boolean>(); // Output the 'show' value

  show: boolean = false;

  tracks = [
    { name: 'Track 1', src: 'assets/Carmen Twillie, Lebo M. - Circle of Life (From _The Lion King_).mp3' },
    { name: 'Track 2', src: 'assets/track2.mp3' },
    { name: 'Track 3', src: 'assets/track3.mp3' },
    { name: 'Track 4', src: 'assets/track4.mp3' },
  ];

  currentSrc = this.tracks[0].src; // default

  selectTrack(src: string) {
    this.currentSrc = src;
    console.log(this.currentSrc);  // Should log the current track's source
  }

  hamburgerMenu() {
    this.show = !this.show;
    console.log(this.show)
    this.showChange.emit(this.show); // Emit the new 'show' value to the parent component
  }
}
