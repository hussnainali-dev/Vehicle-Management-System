import { Component } from '@angular/core';
import { LatestPost } from '../../components/latest-post/latest-post';
import { Carousel } from '../../components/carousel/carousel';
import { Categories } from '../../components/categories/categories';
import { SearchNavbar } from '../../components/search-navbar/search-navbar';
import $ from 'jquery';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [
    Carousel,
    SearchNavbar,
    Categories,
    LatestPost
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
