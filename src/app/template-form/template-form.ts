import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css'
})
export class TemplateForm {
user={
  firstName:'',
  lastName:'',
  mobile:'',
  email:''
}
ngOnInit():void{}
onSubmit(form:NgForm){
  console.log(form);
}
onReset(form:NgForm){
  form.resetForm();
}
}
