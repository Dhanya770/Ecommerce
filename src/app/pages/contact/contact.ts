import { Component } from '@angular/core';
import { Form } from '../../ui/form/form';
import { CardAbout } from '../../ui/card-about/card-about';

@Component({
  selector: 'app-contact',
  imports: [Form,CardAbout],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {}
