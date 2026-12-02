
import { Component, OnInit, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CriterisCerca, VideojocsService } from '../../services/videojocs.service';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';


@Component({
  imports: [DecimalPipe, FormulariCercaComponent],
  selector: 'app-cataleg-page',
  styleUrl: './cataleg-page.component.scss',
  templateUrl: './cataleg-page.component.html',
})
export class CatalegPageComponent implements OnInit {
  readonly videojocsService = inject(VideojocsService);

  ngOnInit(): void {
    this.videojocsService.carregarTot();
  }

  onCerca(criteris: CriterisCerca): void {
  this.videojocsService.cercar(criteris);
}

  reintentar(): void {
    this.videojocsService.reintentar();
  }
}
