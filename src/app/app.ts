import { Component } from '@angular/core';

import { HomeComponent } from './Components/home/home.component';
import { FooterComponent } from './footer/footer.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [ HomeComponent, FooterComponent,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
   showMenu: boolean = false;  // Variable to hold the state of the menu (show or hide)

  // This method will be called when the 'showChange' event is emitted from HomeComponent
  onShowChange(show: boolean): void {
    this.showMenu = show;
    console.log('Menu visibility status:', this.showMenu);  // Logs the new value of 'showMenu'
  }
  onClick(){
     this.showMenu=!this.showMenu
  }
}
