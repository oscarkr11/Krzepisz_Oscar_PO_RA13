import { TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { ReservaPage } from './reserva.page';

describe('ReservaPage', () => {
  it('monta el calendario y valida el correo y el aforo al cambiar de sala', async () => {
    TestBed.configureTestingModule({ imports: [ReservaPage], providers: [provideIonicAngular()] });
    const fixture = TestBed.createComponent(ReservaPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const pagina = fixture.componentInstance;
    expect(fixture.nativeElement.querySelector('ion-datetime#dia')).toBeTruthy();
    expect(pagina.valido).toBeFalse();
    pagina.elegirSala('a1');
    pagina.validarCorreo('sin-arroba');
    expect(pagina.valido).toBeFalse();
    pagina.validarCorreo('prueba@example.org');
    expect(pagina.valido).toBeTrue();
    pagina.asistentes = 13;
    expect(pagina.valido).toBeFalse();
    pagina.elegirSala('lab');
    expect(pagina.valido).toBeTrue();
    pagina.fecha = '2000-01-01';
    expect(pagina.valido).toBeFalse();
  });
});
