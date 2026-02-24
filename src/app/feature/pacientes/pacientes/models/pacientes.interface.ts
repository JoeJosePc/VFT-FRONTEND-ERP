export interface RespuestaListarPacientes {
    content: Paciente[]
    page: number
    size: number
    totalElements: number
    totalPages: number
    hasNext: boolean
    hasPrevious: boolean
}

export interface Paciente {
  id: number
  pacienteVersion?: number
  documentTypeCode: string
  documentTypeLabel: string
  numeroDocumento: string
  nombres: string
  apellidos: string
  gender?:string
  fechaNacimiento?: string
  email: string
  telefono: string
  direccion?: string
  distrito?: string
  distritoTrabajo?: string
  naturalDe?: string
  occupationId: number
  occupationText: string
  cumpleHoy: boolean
  cumpleEsteMes: boolean
}
