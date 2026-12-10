
/*
import { CategoriaVideojoc, Videojoc } from "./models/videojoc.model";
import { VIDEOJOCS } from "./services/videojocs.mocks";
import { VideojocsService } from "./services/videojocs.service";
import { LlistaVideojocsComponent } from "./components/llista-videojocs/llista-videojocs.component";
import { FormulariFiltresComponent } from "./components/formulari-filtres/formulari-filtres.component";

// EAC3
import { FormulariNouVideojocComponent } from "./components/formulari-nou-videojoc/formulari-nou-videojoc.component";
import { CatalegPageComponent } from "./pages/cataleg-page/cataleg-page.component";

@Component({
  imports: [RouterOutlet, LlistaVideojocsComponent, FormulariFiltresComponent, FormulariNouVideojocComponent, CatalegPageComponent],
  selector: "app-root",
  styleUrl: "./app.component.scss",
  templateUrl: "./app.component.html",
})
export class App {
  public nomAplicacio = "Biblioteca de videojocs";

  private videojocsService = inject(VideojocsService);

  get videojocsVisibles(): Videojoc[] {
    return this.videojocsService.estat().videojocs;
  }

  videojocSeleccionat: Videojoc | null = null;

  constructor() {
    this.videojocsService.carregarTot();
  }

  aplicaFiltres(filtres: {
    text: string;
    categoria: CategoriaVideojoc | "";
  }): void {
    const text = filtres.text.trim().toLocaleLowerCase();

    this.videojocsService.cercar({
      text: filtres.text,
      categoria: filtres.categoria
    });

    if (this.videojocSeleccionat && !this.videojocsVisibles.some(videojoc =>
      videojoc.id === this.videojocSeleccionat!.id)) {
      this.videojocSeleccionat = null;
    }
  }
}

*/

import { Component, inject, signal } from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { filter } from 'rxjs';



/*
import { AuthService } from './services/auth.service';
*/

interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);


  /*
  readonly auth = inject(AuthService);
  */

  readonly molles = signal<Molla[]>([]);

  constructor() {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe(() => this.molles.set(this.construeixMolles()));
  }

  /** Recorre la ruta activa i recull els breadcrumb de cada nivell */
  private construeixMolles(): Molla[] {
    const molles: Molla[] = [{ etiqueta: 'Inici', url: '/' }];
    let url = '';
    let actual = this.route.root;

    while (actual.firstChild) {
      actual = actual.firstChild;
      const segments = actual.snapshot.url.map((s) => s.path).join('/');
      if (segments) {
        url += `/${segments}`;
      }
      const etiqueta = actual.snapshot.data['breadcrumb'];
      if (etiqueta && molles[molles.length - 1].etiqueta !== etiqueta) {
        molles.push({ etiqueta, url });
      }
    }
    return molles;
  }
}
