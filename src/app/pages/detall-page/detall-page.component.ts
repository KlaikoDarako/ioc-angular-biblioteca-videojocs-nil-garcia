import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { Videojoc } from '../../models/videojoc.model';
import { VideojocsService } from '../../services/videojocs.service';

type Pestanya = 'descripcio' | 'estoc';

interface EstatDetall {
  carregant: boolean;
  videojoc?: Videojoc;
  error?: string;
}

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-detall-page',
  styleUrl: './detall-page.component.scss',
  templateUrl: './detall-page.component.html',
})
export class DetallPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly videojocsService = inject(VideojocsService);

  /** Pestanya activa, llegida de ?tab= (per defecte, descripció) */
  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(
      map((params): Pestanya => params.get('tab') === 'estoc' ? 'estoc' : 'descripcio')
    ),
    { initialValue: 'descripcio' as Pestanya }
  );

  /** Element carregat a partir de :id; cada canvi de paràmetre torna a consultar l'API */
  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) => this.videojocsService.obtenirPerId(id).pipe(
        map((videojoc): EstatDetall => ({ carregant: false, videojoc })),
        catchError(() => of<EstatDetall>({ carregant: false, error: 'No s\'ha trobat cap videojoc amb aquest identificador.'})),
        startWith<EstatDetall>({ carregant: true })
      ))
    ),
    { initialValue: { carregant: true } as EstatDetall }
  );

  /** Navegació programàtica: canvia la pestanya sense perdre l'id */
  canviaPestanya(tab: Pestanya): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  tornaAlCataleg(): void {
    this.router.navigate(['/cataleg'], {
      queryParams: {
        text: this.route.snapshot.queryParamMap.get('text'),
        categoria: this.route.snapshot.queryParamMap.get('categoria')
      }
    });
  }
}
