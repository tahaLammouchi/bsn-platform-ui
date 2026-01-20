import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

  ngOnInit(): void {
    const linkColor = document.querySelectorAll('.nav-link');
    linkColor.forEach(l => {
      if(window.location.href.endsWith(l.getAttribute('href') || '')) {
        l.classList.add('active');
      }
      l.addEventListener('click', () => {
        linkColor.forEach(ln => ln.classList.remove('active'));
        l.classList.add('active');
      })
    });
  }
  logout() {

  }
}
