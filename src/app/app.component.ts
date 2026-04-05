import { Component, OnInit } from '@angular/core'; 
import { Avistamento } from './avistamento.model'; 
import { AvistamentosService } from './avistamentos.service'; // TAREFA 6.2: Importamos el nuevo servicio

// Importaciones de los componentes de layout
import { CabeceiraComponent } from './cabeceira/cabeceira.component';
import { BarraNavegacionComponent } from './barra-navegacion/barra-navegacion.component';
import { UltimosAvistamentosComponent } from './ultimos-avistamentos/ultimos-avistamentos.component';
import { PePaxinaComponent } from './pe-paxina/pe-paxina.component';
import { AvistamentosComponent } from './avistamentos/avistamentos.component'; 
import { CommonModule } from '@angular/common';
import { XestionarAvistamentosComponent } from './xestionar-avistamentos/xestionar-avistamentos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, XestionarAvistamentosComponent, CabeceiraComponent, BarraNavegacionComponent, UltimosAvistamentosComponent, AvistamentosComponent, PePaxinaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit { 
  title = 'Tarefa 6.2'; // Actualizado el título

  // La propiedad avistamentos ahora se rellena mediante suscripción
  avistamentos: Avistamento[] = [];  

  // Propiedad para simular la navegación
  vistaActual: string = 'inicio';

  // TAREFA 6.2: Ya no inyectamos HttpClient aquí, sino nuestro AvistamentosService
  constructor(private avistamentosService: AvistamentosService) {} 

  ngOnInit(): void {
    // TAREFA 6.2: Reemplazamos la carga manual por la suscripción al observable (Apartado 1)
    // El servicio se encarga de decidir si cargar de LocalStorage o del JSON
    this.avistamentosService.getAvistamentos$().subscribe({
      next: (datos) => {
        this.avistamentos = datos.map(ave => ({
          ...ave,
          data: new Date(ave.data)        
        }));
        console.log("AppComponent: Datos cargados y convertidos a objetos Date");
      },
      error: (err) => console.error("Error en la suscripción del AppComponent:", err)
    });
  }

  // TAREFA 5.3: Método para actualizar la vista actual de la aplicación. 
  navegar(seccion: string): void {
    this.vistaActual = seccion;
    console.log("Cambiando vista a: ", seccion);
  }
}