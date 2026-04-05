import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para [(ngModel)]
import { Avistamento } from '../avistamento.model';
import { AvistamentosService } from '../avistamentos.service';

@Component({
  selector: 'app-crear-avistamento',
  standalone: true,
  imports: [CommonModule, FormsModule], // Importamos FormsModule para usar ngModel
  templateUrl: './crear-avistamento.component.html',
  styleUrl: './crear-avistamento.component.css'
})
export class CrearAvistamentoComponent implements OnInit {
  // TAREFA 6.2 - APARTADO 3: Objeto para el enlace bidireccional del formulario
  novoAvistamento: Avistamento = {
    id: '',
    nome: '',
    nomeCientifico: '',
    data: new Date(),
    lugar: '',
    exemplares: 1,
    usuario: '',
    imaxe: '',
    estado: 'perigo-baixo',
    notas: ''
  };

  // Evento para avisar al componente padre (Xestionar) que debe cerrar el formulario
  @Output() pechar = new EventEmitter<void>();

  constructor(private avistamentosService: AvistamentosService) {}

  ngOnInit(): void {
    this.xerarIdProximo();
  }

  // TAREFA 6.2: Calcula el ID deshabilitado (por ejemplo: A031 si hay 30 aves) 
  xerarIdProximo(): void {
    this.avistamentosService.getAvistamentos$().subscribe(lista => {
      let ultimoId = lista.length > 0 ? parseInt(lista[lista.length - 1].id.substring(1)) : 0;
      let proximo = (ultimoId + 1).toString().padStart(3, '0');
      this.novoAvistamento.id = `A${proximo}`;
    });
  }

  // APARTADO 3: Acción del botón ACEPTAR
  aceptar(): void {
    // Usamos o método crear do servizo
    if (this.avistamentosService.crear(this.novoAvistamento)) {
      this.limparFormulario();
      this.pechar.emit(); // Retornamos a la vista del CRUD
    }
  }

  // APARTADO 3: Acción del botón CANCELAR
  cancelar(): void {
    this.limparFormulario();
    this.pechar.emit();
  }

  limparFormulario(): void {
    // Reiniciamos el objeto para vaciar el formulario
    this.novoAvistamento = { 
      id: '', 
      nome: '', 
      nomeCientifico: '',
      data: new Date(), 
      lugar: '', 
      exemplares: 1, 
      usuario: '', 
      imaxe: '', 
      estado: 'perigo-baixo', 
      notas: '' 
    };
  }
}