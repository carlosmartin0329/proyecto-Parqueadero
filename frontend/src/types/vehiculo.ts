export interface Vehiculo {
  id: number
  placa: string
  tipo: 'AUTO' | 'MOTO' | 'CAMIONETA' | 'CAMION'
  marca?: string
  modelo?: string
  color?: string
  propietario?: string
}
