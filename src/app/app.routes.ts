import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { AdminComponent } from './components/admin/admin.component';
import { AddMatchComponent } from './components/add-match/add-match.component';
import { AddPlayerComponent } from './components/add-player/add-player.component';
import { AddTeamComponent } from './components/add-team/add-team.component';
import { MatchesComponent } from './components/matches/matches.component';
import { TeamsTableComponent } from './components/teams-table/teams-table.component';
import { PlayesTableComponent } from './components/playes-table/playes-table.component';
import { TeamsComponent } from './components/teams/teams.component';
import { PlayersComponent } from './components/players/players.component';
export const routes: Routes = [


    {path : "" , component : HomeComponent },
    {path : "signin" , component : LoginComponent },
    {path : "inscription" , component : SignupComponent },
    {path : "admin" , component : AdminComponent },
    {path : "addmatch" , component : AddMatchComponent},
    {path : "addplayer" , component : AddPlayerComponent } ,
    {path : "addteam" , component : AddTeamComponent} ,
    {path : "matches" , component : MatchesComponent} ,
    {path : "teams" , component : TeamsComponent} ,
    {path : "players" , component : PlayersComponent}

];
