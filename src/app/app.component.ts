import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'tdFormTest';


  @ViewChild('signUpForm') signUpForm!: NgForm

  userInfo={
    userName:'JhonDoe',
    email:'Jhon@gmail.com',
    secretquestions:'favBook',
    answer:'JavaScript',
    isSubscribe:true,
    mocOfContact:'Phone'
  }

  mocArr=[
    {
      contactMode:'Email',
    id:'123'
  },{
      contactMode:'Phone',
    id:'124'
  }
  ]

  onSignUp(){
   if(this.signUpForm.valid){
     console.log(this.signUpForm);
    console.log(this.signUpForm.form.value);
    
   }
    
  }

  patchData(){
    this.signUpForm.form.patchValue(this.userInfo)
  }
}
