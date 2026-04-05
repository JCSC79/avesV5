export interface Avistamento {
    id: string; // Identificador único
    nome: string; // Nombre común
    nomeCientifico: string; // Nombre científico
    data: Date; // Fecha de la observación
    lugar: string; // Lugar de la observación
    exemplares: number; // Número de ejemplares
    usuario: string; // Usuario
    imaxe: string; // Imagen
    estado: 'perigo-baixo' | 'perigo-medio' | 'perigo-alto'; // Estado de conservación
    notas?: string; // Notas adicionales (opcional por eso usamos el ?)
}