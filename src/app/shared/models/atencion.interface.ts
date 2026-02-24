import { Terapeuta } from "./terapeuta.interface"

export interface Atencione {
  atencionId: number
  legacyCitaId: number
  modoCode: string
  modoLabel: string
  modoDescripcion: string
  estado: string
  fechaInicio: string
  fechaFin: string
  terapeuta: Terapeuta
  preInfo: PreInfo
  anamnesis: Anamnesis
  evaluacion: Evaluacion
  alta: Alta
  sesiones: Sesione[]
}

export interface PreInfo {
  servicio: string
  motivoConsulta: any
  realizaActividadFisica: any
  totalSesiones: number
  numeroSesionesAtendidas: number
  horaCita: string
}


export interface Anamnesis {
  realizaActividadFisica: boolean
  nivelActividad: any
  relatoCronologico: string
  actividades: any[]
  sintomas: Sintoma[]
}

export interface Sintoma {
  code: string
  label: string
  detalle: string
}

export interface Evaluacion {
  evaluacionId: number
  regiones: Region[]
  diagnosticoMedico: string
  diagnosticoFisio: string
  evaValor: number
  evaDescripcion: string
  cie: string
  tests: Test[]
  tratamiento: Tratamiento
  cies: Cy[]
}

export interface Region {
  code: string
  label: string
  detalle: string
}

export interface Test {
  code: string
  label: string
  detalle: string
}

export interface Tratamiento {
  prescripcion: string
  observaciones: string
  tipos: Tipo[]
}

export interface Tipo {
  code: string
  label: string
  detalle: any
}

export interface Cy {
  code: string
  label: string
  detalle: string
}

export interface Alta {
  generar: boolean
  condicionCode: any
  condicionLabel: any
  recomendaciones: any
}

export interface Sesione {
  atencionId: number
  estado: string
  fechaInicio: string
  fechaFin: string
  horaCita: string
  servicio: string
  motivoConsulta: any
  terapeuta: Terapeuta
  evaluacion: Evaluacion
  alta: Alta
  preInfo: PreInfo
}




