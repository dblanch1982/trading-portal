import { Component } from '@angular/core';
import { Operations } from '../operations/operations';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Operations],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {}
