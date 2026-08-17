import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-errors-message',
  standalone: true,
  imports: [],
  templateUrl: './errors-message.component.html',
  styleUrl: './errors-message.component.scss'
})
export class ErrorsMessageComponent {
  @Input() control!: AbstractControl |null
}