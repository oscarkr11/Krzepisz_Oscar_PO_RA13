import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BotonConfirmacionComponent } from './boton-confirmacion.component';

describe('BotonConfirmacionComponent', () => {
  let fixture: ComponentFixture<BotonConfirmacionComponent>;
  let boton: HTMLElement;
  let componente: BotonConfirmacionComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [BotonConfirmacionComponent] });
    fixture = TestBed.createComponent(BotonConfirmacionComponent);
    componente = fixture.componentInstance;
    fixture.detectChanges();
    boton = fixture.nativeElement.querySelector('ion-button');
  });

  it('empieza en reposo con el texto predeterminado', () => {
    expect(componente.estado).toBe('reposo');
    expect(boton.textContent?.trim()).toBe('Aceptar');
  });

  it('pregunta y anuncia una sola transición con el primer clic', () => {
    const cambio = spyOn(componente.estadoCambio, 'emit');
    boton.click();
    fixture.detectChanges();
    expect(boton.textContent?.trim()).toBe('¿Seguro?');
    expect(cambio).toHaveBeenCalledOnceWith('confirmando');
  });

  it('confirma una vez y desactiva el temporizador', fakeAsync(() => {
    const si = spyOn(componente.confirmado, 'emit');
    const no = spyOn(componente.cancelado, 'emit');
    const cambio = spyOn(componente.estadoCambio, 'emit');
    boton.click();
    boton.click();
    tick(componente.tiempoEspera);
    expect(si).toHaveBeenCalledTimes(1);
    expect(no).not.toHaveBeenCalled();
    expect(cambio.calls.allArgs()).toEqual([['confirmando'], ['reposo']]);
  }));

  it('cancela justo al vencer el plazo', fakeAsync(() => {
    const no = spyOn(componente.cancelado, 'emit');
    boton.click();
    tick(componente.tiempoEspera - 1);
    expect(no).not.toHaveBeenCalled();
    tick(1);
    expect(no).toHaveBeenCalledTimes(1);
    expect(componente.estado).toBe('reposo');
  }));

  it('ignora el clic si está deshabilitado', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const cambio = spyOn(componente.estadoCambio, 'emit');
    boton.click();
    expect(componente.estado).toBe('reposo');
    expect(cambio).not.toHaveBeenCalled();
  });

  it('Escape cancela una vez aunque se repita', fakeAsync(() => {
    const no = spyOn(componente.cancelado, 'emit');
    boton.click();
    for (let i = 0; i < 2; i++) {
      boton.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }
    expect(no).toHaveBeenCalledTimes(1);
    expect(componente.estado).toBe('reposo');
    tick(3000);
    expect(no).toHaveBeenCalledTimes(1);
  }));

  it('respeta el mínimo de 500 ms', fakeAsync(() => {
    fixture.componentRef.setInput('tiempoEspera', 50);
    boton.click();
    tick(499);
    expect(componente.estado).toBe('confirmando');
    tick(1);
    expect(componente.estado).toBe('reposo');
  }));

  it('elimina el temporizador al destruir el componente', fakeAsync(() => {
    const no = spyOn(componente.cancelado, 'emit');
    boton.click();
    fixture.destroy();
    tick(3000);
    expect(no).not.toHaveBeenCalled();
  }));
});
