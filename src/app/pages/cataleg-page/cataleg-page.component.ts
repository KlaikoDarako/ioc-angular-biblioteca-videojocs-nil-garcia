
import { Component, OnInit, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CriterisCerca, VideojocsService } from '../../services/videojocs.service';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';
import { ActivatedRoute, Router } from '@angular/router';
import { Videojoc } from '../../models/videojoc.model';


@Component({
  imports: [DecimalPipe, FormulariCercaComponent],
  selector: 'app-cataleg-page',
  styleUrl: './cataleg-page.component.scss',
  templateUrl: './cataleg-page.component.html',
})
export class CatalegPageComponent implements OnInit {
  readonly videojocsService = inject(VideojocsService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // cataleg-page.component.ts
/** Criteris inicials llegits de la URL (?terme=&categoria=) */
readonly criterisInicials: CriterisCerca = {
  text: this.route.snapshot.queryParamMap.get('text') ?? '',
  categoria: this.route.snapshot.queryParamMap.get('categoria') ?? '',
};



  ngOnInit(): void {
    // En lloc de carregarTot(): la primera cerca respecta la URL
    this.videojocsService.cercar(this.criterisInicials);
  }

  onCerca(criteris: CriterisCerca): void {
  this.videojocsService.cercar(criteris);

  // Actualitza la URL sense recarregar; els valors buits s'eliminen amb null
  this.router.navigate([], {
    relativeTo: this.route,
    queryParams: {
      text: criteris.text || null,
      categoria: criteris.categoria || null,
    },
    queryParamsHandling: 'merge',
  });
}

  reintentar(): void {
    this.videojocsService.reintentar();
  }

    veureDetall(videojoc: Videojoc): void {
    this.router.navigate(['/elements', videojoc.id], {
      queryParams: { 
        text: this.route.snapshot.queryParamMap.get('text'),                //guardem per a retornar amb la mateixa cerca
        categoria: this.route.snapshot.queryParamMap.get('categoria'),      //guardem per a retornar amb la mateixa cerca
        tab: 'descripcio' }
    });
  }

}
