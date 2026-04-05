import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, firstValueFrom } from 'rxjs';
import { Avistamento } from './avistamento.model';

@Injectable({
  providedIn: 'root' // Patrón Singleton: instancia única para toda la app
})
export class AvistamentosService {
  // Array privado que actúa como "fuente de verdad" 
  private avistamentos: Avistamento[] = [];

  // Subject reactivo para notificar cambios en tiempo real
  private avistamentos$ = new BehaviorSubject<Avistamento[]>([]);

  constructor(private http: HttpClient) {
    this.inicializarDatos();
  }

  /**
   * Apartado 2: Persistencia en LocalStorage
   * Comprueba si hay datos guardados; si no, carga el JSON original.
   */
  private async inicializarDatos(): Promise<void> {
    let almacenados = localStorage.getItem('avistamentos');

    if (almacenados) {
      // Si existen datos en localStorage, los usamos
      this.avistamentos = JSON.parse(almacenados);
      this.avistamentos$.next(this.avistamentos);
    } else {
      // En caso contrario, tomamos los del archivo .json
      let datosJson = await firstValueFrom(this.http.get<Avistamento[]>('data/avistamentos.json'));
      this.avistamentos = datosJson;
      this.actualizarAlmacenamento(); // Guardamos por primera vez
      this.avistamentos$.next(this.avistamentos);
    }
  }

  // Método auxiliar para no repetir código de guardado en localStorage
  private actualizarAlmacenamento(): void {
    localStorage.setItem('avistamentos', JSON.stringify(this.avistamentos));
    // Emitimos una COPIA del array (con [...]) para que Angular detecte los cambios
    this.avistamentos$.next([...this.avistamentos]);
  }

  /**
   * Apartado 1: Métodos CRUD obligatorios
   */

  // Permite que las componentes se suscriban al flujo de datos
  getAvistamentos$(): Observable<Avistamento[]> {
    return this.avistamentos$.asObservable();
  }

  // crear(avistamento): Añade, actualiza localStorage y devuelve éxito 
  crear(avistamento: Avistamento): boolean {
    try {
      this.avistamentos.push(avistamento);
      this.actualizarAlmacenamento();
      this.avistamentos$.next(this.avistamentos); // Notifica el cambio
      return true;
    } catch (e) {
      return false;
    }
  }

  // modificar(datosVellos, datosNovos): Actualiza datos y persiste
  modificar(datosVellos: Avistamento, datosNovos: Avistamento): boolean {
    let indice = this.avistamentos.findIndex(a => a.id === datosVellos.id);
    if (indice !== -1) {
      this.avistamentos[indice] = datosNovos;
      this.actualizarAlmacenamento();
      this.avistamentos$.next(this.avistamentos);
      return true;
    }
    return false;
  }

  // eliminar(avistamento): Elimina el objeto y persiste
  eliminar(avistamento: Avistamento): boolean {
    let indice = this.avistamentos.findIndex(a => a.id === avistamento.id);
    if (indice !== -1) {
      this.avistamentos.splice(indice, 1);
      this.actualizarAlmacenamento();
      this.avistamentos$.next(this.avistamentos);
      return true;
    }
    return false;
  }

  // consultarEn(posicion): Devuelve el objeto o null
  consultarEn(posicion: number): Avistamento | null {
    return this.avistamentos[posicion] || null;
  }
}