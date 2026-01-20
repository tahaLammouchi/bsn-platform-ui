import { Component } from '@angular/core';

@Component({
  selector: 'app-manage-book',
  templateUrl: './manage-book.component.html',
  styleUrls: ['./manage-book.component.scss']
})
export class ManageBookComponent {
  public errorMsgs: Array<string> = [];
  public selectedPicture: string | undefined;

  onFileSelected($event: Event) {

  }
}
