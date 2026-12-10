import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CriterisCerca, VideojocsService } from '../../services/videojocs.service';
import { termeAmbResultatsValidator } from '../../validadors/terme-amb-resultats.validator';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulari-cerca',
  styleUrl: './formulari-cerca.component.scss',
  templateUrl: './formulari-cerca.component.html',
})
export class FormulariCercaComponent {
  private readonly videojocsService = inject(VideojocsService);

  @Output() cercaEnviada = new EventEmitter<CriterisCerca>();

  @Input() set valorsInicials(criteris: CriterisCerca | undefined) {
  if (criteris) {
    this.formulari.patchValue(criteris, { emitEvent: false });
  }
}

readonly categories = ['Acció','Aventura','Esports','Estratègia','Rol','Simulació',];

  readonly formulari = new FormGroup({
    text: new FormControl('', {
      nonNullable: true,
      validators: [Validators.minLength(3)],
      asyncValidators: [termeAmbResultatsValidator(this.videojocsService)],
    }),
    categoria: new FormControl('', { nonNullable: true }),
  });


  /** Enviament explícit (botó o tecla Retorn) */
  enviar(): void {
    if (this.formulari.invalid || this.formulari.pending) {
      this.formulari.markAllAsTouched();
      return;
    }
    this.emetre();
  }

  netejar(): void {
    this.formulari.reset();
    this.emetre();
  }

  private emetre(): void {
    this.cercaEnviada.emit(this.formulari.getRawValue());
  }

  get text(): FormControl<string> {
    return this.formulari.controls.text;
  }

  get mostrarErrors(): boolean {
    return this.text.invalid && (this.text.dirty || this.text.touched);
  }

  get missatgeError(): string {
    if (this.text.hasError('minlength')) {
      return 'Escriviu 3 caràcters com a mínim.';
    }
    if (this.text.hasError('senseResultats')) {
      return 'Cap element coincideix amb aquest terme.';
    }
    return '';
  }
}


