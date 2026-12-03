import { Component } from '@angular/core';
import { ResultComponent } from '../result/result.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-matches',
  imports: [ResultComponent, NgFor],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css'
})
export class MatchesComponent {

  matchesData : any = [
    {id : 1, scoreOne : 0, scoreTwo : 0, teamOne : "Team A", teamTwo : "Team B"},
    {id : 2, scoreOne : 0, scoreTwo : 3, teamOne : "Team C", teamTwo : "Team D"},
   {id : 3, scoreOne : 5, scoreTwo : 4, teamOne : "Team E", teamTwo : "Team F"}
  ]
}
