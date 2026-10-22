import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  // Método de Login (ya lo tenías)
  async login(email: string, contrasena: string) {
    return await this.supabase.auth.signInWithPassword({
      email: email,
      password: contrasena
    });
  }

  // NUEVO: Método de Registro
  async registro(correo: string, contrasena: string, numeroEmpleado: string, nombreCompleto: string) {
    return await this.supabase.auth.signUp({
      email: correo,
      password: contrasena,
      options: {
        data: {
          numero_empleado: numeroEmpleado,
          nombre_completo: nombreCompleto
        }
      }
    });
  }
}