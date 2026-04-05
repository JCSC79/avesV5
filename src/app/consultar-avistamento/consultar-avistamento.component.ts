import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Avistamento } from '../avistamento.model';

@Component({
  selector: 'app-consultar-avistamento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './consultar-avistamento.component.html',
  styleUrl: './consultar-avistamento.component.css'
})
export class ConsultarAvistamentoComponent {
  // TAREFA 6.2 - APARTADO 1: Recibimos el objeto para consultar sus datos
  @Input() avistamento!: Avistamento;

  // Evento para cerrar la ventana emergente
  @Output() pechar = new EventEmitter<void>();

  // Metodo para avisar al padre que cierre la vista de consulta
  pecharConsulta(): void {
    this.pechar.emit();
  }
}