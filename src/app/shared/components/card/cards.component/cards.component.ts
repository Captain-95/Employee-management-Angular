import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss'],
  standalone: true
})
export class CardsComponent {

  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() padding: string = '24px';
  @Input() hoverable: boolean = false;

}
