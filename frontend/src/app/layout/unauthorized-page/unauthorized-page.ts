import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-unauthorized-page',
  imports: [RouterLink],
  templateUrl: './unauthorized-page.html',
  styleUrl: './unauthorized-page.css'
})
export class UnauthorizedPage {

}
