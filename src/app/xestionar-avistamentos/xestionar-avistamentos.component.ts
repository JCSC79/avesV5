import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Avistamento } from '../avistamento.model';
// TAREFA 6.2 - APARTADO 1: Importamos el servicio para manejar los datos
import { AvistamentosService } from '../avistamentos.service';
// TAREFA 6.2 - APARTADO 3: Importamos el componente de creación
import { CrearAvistamentoComponent } from '../crear-avistamento/crear-avistamento.component';
import { ModificarAvistamentoComponent } from '../modificar-avistamento/modificar-avistamento.component';
import { EliminarAvistamentoComponent } from '../eliminar-avistamento/eliminar-avistamento.component';
import { ConsultarAvistamentoComponent } from '../consultar-avistamento/consultar-avistamento.component';

@Component({
  selector: 'app-xestionar-avistamentos',
  standalone: true,
  imports: [
    CommonModule, 
    CrearAvistamentoComponent,
    ModificarAvistamentoComponent,
    EliminarAvistamentoComponent,
    ConsultarAvistamentoComponent
  ],
  templateUrl: './xestionar-avistamentos.component.html',
  styleUrl: './xestionar-avistamentos.component.css'
})
export class XestionarAvistamentosComponent implements OnInit {
  // Ya no usamos @Input, los datos vendrán del servicio
  avistamentos: Avistamento[] = [];
  avistamentosOrdenados: Avistamento[] = [];

  // TAREFA 6.1 - APARTADO 2: Ordenación por defecto por id ascendente
  campoActual: string = 'id';
  ascendente: boolean = true;

  // Variable para controlar la visibilidad del formulario de creación
  amosarCrear: boolean = false;
  amosarModificar: boolean = false;
  amosarEliminar: boolean = false;
  amosarConsultar: boolean = false;

  // Objeto que pasaremos a los formularios de editar o borrar
  seleccionado!: Avistamento;

  // Inyectamos el servicio en el constructor
  constructor(private avistamentosService: AvistamentosService) { }

  ngOnInit(): void {
    // TAREFA 6.2 - APARTADO 1: Nos suscribimos al observable para recibir cambios en tiempo real
    this.avistamentosService.getAvistamentos$().subscribe({
      next: (datos) => {
        this.avistamentos = datos;
        this.avistamentosOrdenados = [...this.avistamentos];
        // Aplicamos la ordenación por defecto
        this.ordenar(this.campoActual, false);
      }
    });
  }

// TAREFA 6.2 - APARTADO 3: Métodos para abrir y cerrar el formulario de creación
  abrirFormularioCrear(): void {
    this.amosarCrear = true;
  }

  pecharFormularioCrear(): void {
    this.amosarCrear = false;
  }

  // Metodos para el formulario de MODIFICAR (Apartado 4)
  abrirFormularioModificar(ave: Avistamento): void {
    // Creamos una copia para no editar el original antes de darle a ACEPTAR
    this.seleccionado = { ...ave }; 
    this.amosarModificar = true;
  }

  pecharFormularioModificar(): void {
    this.amosarModificar = false;
  }

  // Metodos para el formulario de ELIMINAR (Apartado 5)
  abrirFormularioEliminar(ave: Avistamento): void {
    this.seleccionado = ave;
    this.amosarEliminar = true;
  }

  pecharFormularioEliminar(): void {
    this.amosarEliminar = false;
  }

  // Metodos para la CONSULTA individual
  abrirFormularioConsultar(ave: Avistamento): void {
    this.seleccionado = ave;
    this.amosarConsultar = true;
  }

  pecharFormularioConsultar(): void {
    this.amosarConsultar = false;
  }

  // Lógica para alternar el orden al presionar en las cabeceras
  ordenar(campo: string, inverter: boolean = true): void {
    if (inverter) {
      if (this.campoActual === campo) {
        this.ascendente = !this.ascendente;
      } else {
        this.campoActual = campo;
        this.ascendente = true;
      }
    }

    this.avistamentosOrdenados.sort((a: any, b: any) => {
      let valA = a[campo];
      let valB = b[campo];

      // Manejo de fechas para que la ordenación sea correcta
      if (valA instanceof Date && valB instanceof Date) {
        let timeA = valA.getTime();
        let timeB = valB.getTime();
        return this.ascendente ? timeA - timeB : timeB - timeA;
      }

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
      }
      if (typeof valB === 'string') {
        valB = valB.toLowerCase();
      }

      if (valA < valB) {
        return this.ascendente ? -1 : 1;
      }
      if (valA > valB) {
        return this.ascendente ? 1 : -1;
      }
      return 0;
    });
  }
}