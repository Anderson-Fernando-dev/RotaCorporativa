import { Component } from '@angular/core';

@Component({
  selector: 'app-banner',
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner {

  bannerUrl = '/banner.png';

ngOnInit() {
  this.checkScreen();
  window.addEventListener('resize', () => this.checkScreen());
}

checkScreen() {
  this.bannerUrl = window.innerWidth <= 768
    ? '/banner_mobile.png'
       : '/banner.png';
}


}
