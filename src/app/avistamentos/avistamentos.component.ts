import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Imprescindible para el filtrado
import { Avistamento } from '../avistamento.model';
import { TarxetaAvistamentoComponent } from '../tarxeta-avistamento/tarxeta-avistamento.component';

@Component({
  selector: 'app-avistamentos',
  standalone: true,
  imports: [CommonModule, FormsModule, TarxetaAvistamentoComponent],
  templateUrl: './avistamentos.component.html',
  styleUrl: './avistamentos.component.css'
})
export class AvistamentosComponent {
  @Input() avistamentos: Avistamento[] = [];

  // Propiedades de filtrado
  criterio: string = 'nome'; // Opción por defecto
  filtroTexto: string = '';
  dataInicio: string = '';
  dataFin: string = '';
  filtroEstado: string = '';

  estados = ['perigo-baixo', 'perigo-medio', 'perigo-alto'];

  // Método para reiniciar filtros
  limparFiltros() {
    this.filtroTexto = '';
    this.dataInicio = '';
    this.dataFin = '';
    this.filtroEstado = '';
    this.criterio = 'nome';
  }

  // Lógica de filtrado en tiempo real
  get avistamentosFiltrados() {
    return this.avistamentos.filter(a => {
      if (this.criterio === 'nome') return a.nome.toLowerCase().includes(this.filtroTexto.toLowerCase());
      if (this.criterio === 'cientifico') return a.nomeCientifico.toLowerCase().includes(this.filtroTexto.toLowerCase());
      if (this.criterio === 'usuario') return a.usuario.toLowerCase().includes(this.filtroTexto.toLowerCase());
      
      if (this.criterio === 'estado') {
        return this.filtroEstado === '' || a.estado === this.filtroEstado;
      }

      if (this.criterio === 'data') {
        const d = new Date(a.data).getTime();
        const inicio = this.dataInicio ? new Date(this.dataInicio).getTime() : 0;
        const fin = this.dataFin ? new Date(this.dataFin).getTime() : Infinity;
        return d >= inicio && d <= fin;
      }
      return true;
    });
  }
}