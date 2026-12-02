
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, catchError, map, of, switchMap, timer } from 'rxjs';
import { VideojocsService } from '../services/videojocs.service';


/**
 * Validador asíncron: el terme ha de coincidir amb algun videojoc de l'API.
 * Error retornat: { senseResultats: true }
 */
export function termeAmbResultatsValidator(videojocsService: VideojocsService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const terme = (control.value ?? '').toString().trim();

    // Termes curts o buits: no consultem l'API
    if (terme.length < 3) {
      return of(null);
    }

    return timer(400).pipe(
      switchMap(() => videojocsService.comptarResultats(terme)),
      map((total) => (total > 0 ? null : { senseResultats: true })),
      catchError(() => of(null))
    );
  };
}
