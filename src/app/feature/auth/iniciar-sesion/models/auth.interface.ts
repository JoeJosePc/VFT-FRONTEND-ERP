export interface PayloadIniciarSesion {
    username: string;
    password: string;
    portal: string;
}

export interface RespuestaIniciarSesion {
    usuarioId: number;
    terapistaId: number;
    nombreCompleto: string;
    rol: string;
    portal: string;
    accessToken: string;
}