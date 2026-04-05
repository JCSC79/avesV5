import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Avistamento } from '../avistamento.model';
import { AvistamentosService } from '../avistamentos.service';

@Component({
  selector: 'app-modificar-avistamento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modificar-avistamento.component.html',
  styleUrl: './modificar-avistamento.component.css'
})
export class ModificarAvistamentoComponent {
  // Recibimos el objeto desde la componente de gestión
  @Input() avistamentoAEditar!: Avistamento;

  // Evento para avisar de que hay que cerrar la ventana
  @Output() pechar = new EventEmitter<void>();

  constructor(private avistamentosService: AvistamentosService) { }

  // Acción del botón ACEPTAR
  aceptar(): void {
    // Llamamos al método modificar del servicio
    let exito = this.avistamentosService.modificar(this.avistamentoAEditar, this.avistamentoAEditar);
    
    if (exito) {
      this.pechar.emit();
    }
  }

  // Acción del botón CANCELAR
  cancelar(): void {
    this.pechar.emit();
  }
}