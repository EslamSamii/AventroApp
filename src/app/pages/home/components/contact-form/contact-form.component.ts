import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ContactFormData, ContactFormService } from './services/contact-form.service';
import { finalize } from 'rxjs';
import { ToasterService } from '../../../../core/services/toaster.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
  isSaving = false;
  formData = new FormGroup({
    full_name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone_number: new FormControl('', [Validators.required]),
    company_name: new FormControl(''),
    position: new FormControl(''),
    notes: new FormControl('')
  });

  constructor(
    private contactFormService: ContactFormService,
    private toasterService: ToasterService
  ) {}

  onSubmit() {
    if(this.formData.invalid || this.isSaving){
      this.formData.markAllAsTouched();
      this.toasterService.toaster$.next({message: 'Please fill in all required fields correctly', success: false});
      return;
    }

    this.isSaving = true;
    this.contactFormService.contactUs(this.formData.value as ContactFormData)
      .pipe(finalize(() => this.isSaving = false))
      .subscribe({
        next: () => {
          this.toasterService.toaster$.next({message: 'Form submitted successfully!', success: true});
          this.formData.reset();
        },
        error: (error) => {
          console.error(error);
          this.toasterService.toaster$.next({message: error?.error?.error?.message || 'An error occurred while submitting the form', success: false});
        }
      });
  }

  public getFormControl(control: string): FormControl {
    return this.formData.get(control) as FormControl;
  }
}
