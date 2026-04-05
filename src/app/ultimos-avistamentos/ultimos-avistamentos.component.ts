import { Component, Input, OnChanges, SimpleChanges } from '@angular/core'; // Añadimos OnChanges y SimpleChanges
import { CommonModule, DatePipe } from '@angular/common'; 
import { Avistamento } from '../avistamento.model'; 
import { TarxetaAvistamentoComponent } from '../tarxeta-avistamento/tarxeta-avistamento.component'; 

@Component({
  selector: 'app-ultimos-avistamentos',
  standalone: true,
  imports: [CommonModule, DatePipe, TarxetaAvistamentoComponent], 
  templateUrl: './ultimos-avistamentos.component.html',
  styleUrl: './ultimos-avistamentos.component.css'
})
export class UltimosAvistamentosComponent implements OnChanges { // Implementamos OnChanges
  
  @Input() avistamentos: Avistamento[] = []; 

  // Este método detecta cuando llegan los datos del servicio desde AppComponent
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['avistamentos']) {
      console.log("UltimosAvistamentos: Datos recibidos y listos para filtrar");
    }
  }

  eRecente(avistamento: Avistamento): boolean {
    let agora = Date.now();
    
    // IMPORTANTE: Aseguramos que data sea un objeto Date
    // A veces, al recuperar de LocalStorage, vuelve a ser un string.
    let fechaReal = (avistamento.data instanceof Date) 
      ? avistamento.data 
      : new Date(avistamento.data);

    let dataAvistamento = fechaReal.getTime();
    let limite48Horas = 48 * 60 * 60 * 1000;
    let diferencia = agora - dataAvistamento;
    
    // Verificamos el rango (últimas 48 horas)
    return diferencia >= 0 && diferencia <= limite48Horas;
  }
}