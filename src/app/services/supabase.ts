import { Service } from '@angular/core';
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

  // Método para iniciar sesión de forma segura
  async login(email: string, contrasena: string) {
    return await this.supabase.auth.signInWithPassword({
      email: email,
      password: contrasena
    });
  }
}

@Service()
export class Supabase {
}
