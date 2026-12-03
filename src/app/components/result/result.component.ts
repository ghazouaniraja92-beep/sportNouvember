import { NgFor, NgStyle, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-result',
  imports: [NgStyle, NgClass],
  templateUrl: './result.component.html',
  styleUrl: './result.component.css'
})
export class ResultComponent {
//propriete
  @Input() obj: any = {};
 
  //methode
  scorecolor( a: number, b: number) {
  if( a > b){
    return 'green';
  }  else if(a < b) {
    return 'red';

  } else {
    return 'blue';
  }
  }
//methode scoreresult
scoreResult( a: number, b: number){
if (a > b) {
  return 'win';

}else if (a < b){
  return 'loss';
} else { return 'draw';

}



}

}
