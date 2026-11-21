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

  // ==========================================
  // 1. MÉTODOS DE AUTENTICACIÓN (LOGIN/REGISTRO)
  // ==========================================

  async getSession() {
    const { data } = await this.supabase.auth.getSession();
    return data.session;
  }

  async login(email: string, contrasena: string) {
    return await this.supabase.auth.signInWithPassword({
      email: email,
      password: contrasena
    });
  }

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

  // ==========================================
  // 2. MÉTODOS DE NUBE (INCIDENCIAS Y STORAGE)
  // ==========================================

  async subirEvidenciaFotografica(rutaBase64: string, nombreArchivo: string) {
    // Convertir base64 a un archivo Blob para Supabase
    const respuesta = await fetch(rutaBase64);
    const blob = await respuesta.blob();

    // Subir al bucket 'evidencias'
    const { data, error } = await this.supabase.storage
      .from('evidencias')
      .upload(`fotos/${nombreArchivo}`, blob);
    
    if (error) throw error;
    
    // Obtener la URL pública de la foto
    const urlPublica = this.supabase.storage.from('evidencias').getPublicUrl(`fotos/${nombreArchivo}`);
    return urlPublica.data.publicUrl;
  }

  async guardarIncidencia(sku: string, descripcion: string, fotoUrl: string) {
    const session = await this.getSession();
    
    const { data, error } = await this.supabase
      .from('incidencias')
      .insert([
        { 
          sku_producto: sku, 
          descripcion: descripcion, 
          url_evidencia: fotoUrl,
          id_operador: session?.user.id // Vinculado al RLS de seguridad
        }
      ]);

    if (error) throw error;
    return data;
  }
  async cerrarSesion() {
    const { error } = await this.supabase.auth.signOut();
    if (error) throw error;
  }
}