import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { BotonConfirmacionComponent } from '../components/boton-confirmacion/boton-confirmacion.component';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonList, IonItem, IonLabel, BotonConfirmacionComponent],
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss']
})
export class CatalogoPage {
  ejemplos = ['Por defecto', 'Textos personalizados', 'Deshabilitado'];
  eventos: { hora: string; origen: string; evento: string }[] = [];

  registrar(origen: string, evento: string) {
    this.eventos.unshift({ hora: new Date().toLocaleTimeString('es-ES'), origen, evento });
  }
}
