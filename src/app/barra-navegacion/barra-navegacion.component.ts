import { Component, Input, Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barra-navegacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './barra-navegacion.component.html',
  styleUrl: './barra-navegacion.component.css'
})
export class BarraNavegacionComponent {
  // TAREFA 5.3 - APARTADO 1. Recibimos del padre (AppComponent) cual es la sección que debe estar marcada como activa
  @Input() seccionActiva: string = 'inicio';

  // Emisor de eventos para avisar al padre de que el usuario quiere cambiar de vista.
  @Output() cambioSeccion = new EventEmitter<string>();

  // Esta función se ejecuta cuando el usuario presiona en una opción del menú.
  // Recibe el nombre de la sección ('inicio' o 'avistamentos') y avisa al padre.
  onNavegar(seccion: string): void {
    // Emitimos el nombre de la sección para que el padre lo reciba
    this.cambioSeccion.emit(seccion);
  }

}
