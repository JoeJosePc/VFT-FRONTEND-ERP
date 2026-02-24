export interface RespuestaCatalogoPaciente {
    tiposDocumento: TiposDocumento[]
    tiposGenero: TiposGenero[]
    tiposOcupacion: TiposOcupacion[]
}

export interface TiposDocumento {
    code: string
    label: string
}

export interface TiposGenero {
    code: string
    label: string
}

export interface TiposOcupacion {
    code: string
    label: string
}
