import { Atencione } from "../../../../shared/models/atencion.interface";
import { Paciente } from "../../pacientes/models/pacientes.interface";

export interface RespuestaDetallePaciente extends Paciente {
    historial: Historial
}

export interface DetallePacienteHCE extends Paciente {
    historiaPaciente: Historial,
    atenciones: Atencione[]
}

export interface RespuestaDetalleHC {
    message: string,
    code: number,
    dataPaciente: DetallePacienteHCE
    totalAtenciones: number
    totalAtendidas: number
    totalNoAtendidas: number
    usuarioConsulta: string
    rolConsulta: string
    fechaHoraConsulta: string
    page: number
    size: number
    totalElements: number
    totalPages: number
    hasNext: boolean
    hasPrevious: boolean
}

export interface Historial {
    id?: number
    version?: number
    antecedentesMedicos: string
    cirugiasPrevias: string
    medicamentosActuales: string
    alergias: string
}