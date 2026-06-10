import { Component } from '@angular/core';
import { Carousel } from '../../ui/carousel/carousel';
import { Categories } from '../../ui/categories/categories';
import { OfferBanner } from '../../ui/offer-banner/offer-banner';

@Component({
  selector: 'app-home',
  imports: [Carousel,Categories,OfferBanner],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
