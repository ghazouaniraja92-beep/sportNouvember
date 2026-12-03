import { Component } from '@angular/core';
import { MatchesTableComponent } from '../matches-table/matches-table.component';
import { TeamsTableComponent } from '../teams-table/teams-table.component';
import { PlayesTableComponent } from '../playes-table/playes-table.component';

@Component({
  selector: 'app-admin',
  imports: [MatchesTableComponent, TeamsTableComponent, PlayesTableComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

}
