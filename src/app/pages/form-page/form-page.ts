import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './form-page.html',
  styleUrls: ['./form-page.css'],
})
export class FormPageComponent {
  contactForm: FormGroup;
  submitted = false;
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  get name() { return this.contactForm.get('name'); }
  get email() { return this.contactForm.get('email'); }
  get subject() { return this.contactForm.get('subject'); }
  get message() { return this.contactForm.get('message'); }

  onSubmit(): void {
    this.submitted = true;
    if (this.contactForm.valid) {
      this.successMessage = `Thank you, ${this.name?.value}! Your message has been received.`;
      this.contactForm.reset();
      this.submitted = false;
    }
  }
}