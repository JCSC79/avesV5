import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Avistamento } from '../avistamento.model';
import { AvistamentosService } from '../avistamentos.service';

@Component({
  selector: 'app-eliminar-avistamento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eliminar-avistamento.component.html',
  styleUrl: './eliminar-avistamento.component.css'
})
export class EliminarAvistamentoComponent {
  // Recibimos el objeto que el usuario quiere borrar (Apartado 5)
  @Input() avistamentoAEliminar!: Avistamento;

  // Evento para cerrar la ventana emergente
  @Output() pechar = new EventEmitter<void>();

  constructor(private avistamentosService: AvistamentosService) { }

  // Acción del botón ELIMINAR
  confirmarBorrado(): void {
    // Usamos el método eliminar del servicio (Apartado 1)
    let exito = this.avistamentosService.eliminar(this.avistamentoAEliminar);
    
    if (exito) {
      this.pechar.emit(); // Cerramos la ventana al terminar
    }
  }

  // Acción del botón CANCELAR
  cancelar(): void {
    this.pechar.emit();
  }
}