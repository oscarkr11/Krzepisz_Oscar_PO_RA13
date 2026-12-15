import { Component, EventEmitter, HostListener, Input, OnDestroy, Output } from '@angular/core';
import { IonButton } from '@ionic/angular/standalone';

type Estado = 'reposo' | 'confirmando';

/**
 * Solicita dos pulsaciones consecutivas para ejecutar una acción.
 * @example
 * <app-boton-confirmacion texto="Borrar" (confirmado)="borrar()"></app-boton-confirmacion>
 */
@Component({
  selector: 'app-boton-confirmacion',
  standalone: true,
  imports: [IonButton],
  templateUrl: './boton-confirmacion.component.html',
  styleUrls: ['./boton-confirmacion.component.scss']
})
export class BotonConfirmacionComponent implements OnDestroy {
  /** Texto inicial del botón. */
  @Input() texto = 'Aceptar';
  /** Pregunta que aparece tras la primera pulsación. */
  @Input() textoConfirmacion = '¿Seguro?';
  /** Plazo para confirmar en milisegundos, con un mínimo de 500. */
  @Input({transform: (ms: number) => Math.max(500, ms)}) tiempoEspera = 3000;
  /** Color de Ionic en reposo. */
  @Input() color = 'primary';
  /** Impide iniciar o confirmar una acción. */
  @Input() disabled = false;

  /** Avisa de una segunda pulsación dentro del plazo. */
  @Output() confirmado = new EventEmitter<void>();
  /** Avisa de la cancelación por Escape o fin del plazo. */
  @Output() cancelado = new EventEmitter<void>();
  /** Publica cada transición una sola vez. */
  @Output() estadoCambio = new EventEmitter<Estado>();

  private actual: Estado = 'reposo';
  private temporizador?: ReturnType<typeof setTimeout>;

  /** Estado de solo lectura para la plantilla y el padre. */
  get estado(): Estado { return this.actual; }

  /** Inicia la espera o confirma si ya había una petición. */
  pulsar(): void {
    if (this.disabled) return;
    if (this.actual === 'confirmando') {
      this.confirmar();
      return;
    }
    this.temporizador = setTimeout(() => this.cancelar(), this.tiempoEspera);
    this.cambiarEstado('confirmando');
  }

  /** Finaliza una petición pendiente y comunica la aceptación. */
  confirmar(): void {
    if (this.disabled || this.actual !== 'confirmando') return;
    this.cambiarEstado('reposo');
    this.confirmado.emit();
  }

  /** Descarta la petición pendiente al agotar el tiempo o pulsar Escape. */
  @HostListener('keydown.escape')
  cancelar(): void {
    if (this.actual !== 'confirmando') return;
    this.cambiarEstado('reposo');
    this.cancelado.emit();
  }

  /** Centraliza la transición y detiene el reloj al volver a reposo. */
  private cambiarEstado(nuevo: Estado): void {
    if (nuevo === this.actual) return;
    if (nuevo === 'reposo') clearTimeout(this.temporizador);
    this.actual = nuevo;
    this.estadoCambio.emit(nuevo);
  }

  /** Evita eventos tardíos cuando se retira el componente. */
  ngOnDestroy(): void {
    clearTimeout(this.temporizador);
  }
}
