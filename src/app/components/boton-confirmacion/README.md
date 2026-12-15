# Botón de confirmación

Evita ejecutar una acción delicada con una sola pulsación. El componente avisa al padre, que decide qué hacer cuando recibe la confirmación.

## Estados

- reposo → primer clic → confirmando → segundo clic → reposo (confirmado)
- reposo → primer clic → confirmando → Escape o fin del plazo → reposo (cancelado)

Durante la espera el color cambia a warning. Cada transición emite estadoCambio antes del resultado de la acción.

## Interfaz pública

| Clase | Nombre | Tipo | Valor inicial o función |
| --- | --- | --- | --- |
| Entrada | texto | string | Aceptar |
| Entrada | textoConfirmacion | string | ¿Seguro? |
| Entrada | tiempoEspera | number | 3000 ms, mínimo 500 |
| Entrada | color | string | primary |
| Entrada | disabled | boolean | false. Si se activa bloquea las pulsaciones |
| Propiedad | estado | 'reposo' o 'confirmando' | reposo, solo lectura |
| Salida | confirmado | void | Segunda pulsación dentro del plazo |
| Salida | cancelado | void | Escape o fin del plazo |
| Salida | estadoCambio | 'reposo' o 'confirmando' | Nuevo estado |
| Método | pulsar() | void | Inicia la espera o confirma |
| Método | confirmar() | void | Acepta una petición pendiente |
| Método | cancelar() | void | Descarta una petición pendiente |

## Ejemplo

Añade BotonConfirmacionComponent a imports del componente padre y define borrar() en su clase.

```html
<app-boton-confirmacion texto="Borrar" textoConfirmacion="¿Borrar ahora?"
  [tiempoEspera]="5000" color="danger" (confirmado)="borrar()">
</app-boton-confirmacion>
```

## Teclado

Usa Tab para enfocar el botón y pulsa Intro o Espacio dos veces para confirmar. Escape cancela mientras el botón tiene el foco. La región aria-live="polite" anuncia el cambio de texto.

