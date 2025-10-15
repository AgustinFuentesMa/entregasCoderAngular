export interface Usuario {
  id: number;
  nombreUsuario: string;
  password: string;
  rol: 'admin' | 'usuario';
}
