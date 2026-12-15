import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonInput, IonSelect,
  IonSelectOption, IonCheckbox, IonButton, IonNote, IonDatetimeButton,
  IonDatetime, IonModal, ToastController
} from '@ionic/angular/standalone';
import { Sala, SalasService } from '../services/salas.service';

function fechaLocal(dias: number): string {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  return [fecha.getFullYear(), fecha.getMonth() + 1, fecha.getDate()]
    .map(n => String(n).padStart(2, '0')).join('-');
}

@Component({
  selector: 'app-reserva',
  standalone: true,
  templateUrl: './reserva.page.html',
  styleUrls: ['./reserva.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList,
    IonInput, IonSelect, IonSelectOption, IonCheckbox, IonButton, IonNote,
    IonDatetimeButton, IonDatetime, IonModal]
})
export class ReservaPage {
  private servicio = inject(SalasService);
  private toast = inject(ToastController);
  readonly salas = this.servicio.getSalas();
  sala?: Sala;
  correo = '';
  tocado = false;
  asistentes: number | null = 1;
  proyector = false;
  minimo = fechaLocal(1);
  maximo = fechaLocal(3652);
  fecha = this.minimo;
  enviando = false;

  validarCorreo(valor?: string | null) {
    this.correo = valor ?? '';
    this.tocado = true;
  }

  get correoValido() {
    return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(this.correo);
  }

  elegirSala(id: string) {
    this.sala = this.servicio.getSala(id);
  }

  get excedido() {
    return !!this.sala && Number(this.asistentes) > this.sala.aforo;
  }

  get valido() {
    return this.correoValido && !!this.sala && Number.isInteger(this.asistentes)
      && Number(this.asistentes) >= 1 && Number(this.asistentes) <= 60
      && !this.excedido && !!this.fecha && this.fecha > fechaLocal(0)
      && this.fecha <= this.maximo && !this.enviando;
  }

  async reservar() {
    if (!this.valido || !this.sala) return;
    this.enviando = true;
    try {
      const aviso = await this.toast.create({
        message: 'Reserva confirmada: ' + this.sala.nombre + ' para ' + this.asistentes + ' personas',
        duration: 2000, position: 'bottom'
      });
      await aviso.present();
      this.reiniciar();
    } finally {
      this.enviando = false;
    }
  }

  private reiniciar() {
    this.correo = '';
    this.tocado = false;
    this.asistentes = 1;
    this.sala = undefined;
    this.proyector = false;
    this.minimo = fechaLocal(1);
    this.fecha = this.minimo;
  }
}
