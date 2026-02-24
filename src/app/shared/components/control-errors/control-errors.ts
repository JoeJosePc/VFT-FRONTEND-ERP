import { Component, effect, input, signal } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-control-errors',
  imports: [],
  templateUrl: './control-errors.html',

})
export class ControlErrors { 
  control = input<AbstractControl | null>(null);
  formGroup = input<FormGroup>();
  controlName = input<string>();

  ctrl = signal<AbstractControl | null>(null);
  constructor( ) {
    effect(() => {
      const directControl = this.control();     
      const fromFormGroup = this.formGroup()?.get(this.controlName()!) ?? null;
      this.ctrl.set(directControl ?? fromFormGroup);
    });
  }
  showErrors(): boolean {
    if (!this.ctrl()) return false;
    return (this.ctrl()!.touched || this.ctrl()!.dirty) && this.ctrl()!.invalid;
  }

  isInvalid(): boolean {
    if (!this.ctrl()) return false;
    return this.ctrl()!.invalid && (this.ctrl()!.touched || this.ctrl()!.dirty);
  }
}
