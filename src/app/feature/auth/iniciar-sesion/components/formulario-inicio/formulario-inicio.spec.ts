import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { FormularioInicio } from './formulario-inicio';

describe('FormularioInicio', () => {
  let component: FormularioInicio;
  let fixture: ComponentFixture<FormularioInicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioInicio, ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioInicio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with required fields', () => {
    expect(component.form).toBeDefined();
    expect(component.form.get('username')).toBeTruthy();
    expect(component.form.get('password')).toBeTruthy();
    expect(component.form.get('portal')).toBeTruthy();
  });

  it('should initialize form with portal set to default tipoPortal', () => {
    expect(component.form.get('portal')?.value).toBe('admin'); // default from environment
  });

  it('should set portal to input tipoPortal', () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      imports: [FormularioInicio, ReactiveFormsModule]
    });

    const fixture = TestBed.createComponent(FormularioInicio);
    fixture.componentRef.setInput('tipoPortal', 'test-portal');
    fixture.detectChanges();

    // Test that the input signal has the correct value
    expect(fixture.componentInstance.tipoPortal()).toBe('test-portal');
  });

  it('should validate username as required and email', () => {
    const usernameControl = component.form.get('username');
    usernameControl?.setValue('');
    expect(usernameControl?.valid).toBeFalse();
    expect(usernameControl?.errors?.['required']).toBeTruthy();

    usernameControl?.setValue('invalid-email');
    expect(usernameControl?.valid).toBeFalse();
    expect(usernameControl?.errors?.['email']).toBeTruthy();

    usernameControl?.setValue('admin@vidafisioterapia.com');
    expect(usernameControl?.valid).toBeTrue();
  });

  it('should validate password as required and minLength 8', () => {
    const passwordControl = component.form.get('password');
    passwordControl?.setValue('');
    expect(passwordControl?.valid).toBeFalse();
    expect(passwordControl?.errors?.['required']).toBeTruthy();

    passwordControl?.setValue('short');
    expect(passwordControl?.valid).toBeFalse();
    expect(passwordControl?.errors?.['minlength']).toBeTruthy();

    passwordControl?.setValue('vida2025');
    expect(passwordControl?.valid).toBeTrue();
  });

  it('should validate portal as required', () => {
    const portalControl = component.form.get('portal');
    portalControl?.setValue('');
    expect(portalControl?.valid).toBeFalse();
    expect(portalControl?.errors?.['required']).toBeTruthy();

    portalControl?.setValue('medico');
    expect(portalControl?.valid).toBeTrue();
  });

  it('should not emit if form is invalid', () => {
    spyOn(component.pasarFormulario, 'emit');
    component.form.get('username')?.setValue('');
    component.enviarFormulario();
    expect(component.pasarFormulario.emit).not.toHaveBeenCalled();
  });

  it('should mark all fields as touched if form is invalid', () => {
    component.form.get('username')?.setValue('');
    component.enviarFormulario();
    expect(component.form.get('username')?.touched).toBeTrue();
    expect(component.form.get('password')?.touched).toBeTrue();
    expect(component.form.get('portal')?.touched).toBeTrue();
  });

  it('should emit form value if form is valid', () => {
    spyOn(component.pasarFormulario, 'emit');
    component.form.setValue({
      username: 'admin@vidafisioterapia.com',
      password: 'vida2025',
      portal: 'medico'
    });
    component.enviarFormulario();
    expect(component.pasarFormulario.emit).toHaveBeenCalledWith({
      username: 'admin@vidafisioterapia.com',
      password: 'vida2025',
      portal: 'medico'
    });
  });
});