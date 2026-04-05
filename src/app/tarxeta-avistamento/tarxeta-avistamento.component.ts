import { Component, Input, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // Necesitamos DatePipe si el componente es standalone
import { Avistamento } from '../avistamento.model'; //  ruta al modelo

@Component({
  selector: 'app-tarxeta-avistamento',
  standalone: true,
  // Necesitamos el CommonModule para el *ngIf y el DatePipe para el formato de la fecha
  imports: [CommonModule, DatePipe], 
  templateUrl: './tarxeta-avistamento.component.html',
  styleUrl: './tarxeta-avistamento.component.css'
})
export class TarxetaAvistamentoComponent implements OnInit {
  
  // TAREA 5.2 REQUISITO: Recibir o obxecto avistamento.
  // El padre pasará un objeto, y el hijo lo recibirá en esta propiedad.
  @Input({ required: true }) avistamento!: Avistamento;

  ngOnInit(): void {
    // Si necesitamos depurar el objeto recibido, podemos hacerlo aquí
    // console.log("Tarjeta recibida:", this.avistamento.nome); 
  }

}