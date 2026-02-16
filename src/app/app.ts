import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Counter-app');

  count=0;

  increment(){
    this.count++;
  }

  decrement(){
    this.count--;
  }
  reset(){
    this.count=0;
  }
  handlecounter(value:String){
    if(value=="minus"){
      this.count--;
    }else if(value=="plus"){
      this.count++;
    }else if(value=="reset"){
      this.count=0;
    }
  }
}
