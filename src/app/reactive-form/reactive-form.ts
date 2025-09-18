import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validator, Form, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css'
})
export class ReactiveForm {
userForm: FormGroup
constructor(private fb:FormBuilder){
  this.userForm=this.fb.group({
    name:new FormControl('',[Validators.required,Validators.minLength(4)]),
    fName:new FormControl('',[Validators.required,Validators.minLength(4)]),
    mobile: new FormControl('',[Validators.required,Validators.minLength(4),Validators.maxLength(10)]),
    email:new FormControl('',[Validators.required,Validators.email]),
  })
}
onSubmit(){
  if(this.userForm.valid){
    alert(JSON.stringify(this.userForm.value))
  }
  }

onReset(){
  this.userForm.reset();
}
}
