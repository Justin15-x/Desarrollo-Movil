import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseService } from '../services/supabase';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false, // <-- Cambia a false aquí
})
export class RegistroPage {
  numeroEmpleado: string = '';
  nombreCompleto: string = '';
  correo: string = '';
  contrasena: string = '';
  terminosAceptados: boolean = false;
  cargando: boolean = false;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  async registrar() {
    // 1. Validaciones básicas
    if (!this.numeroEmpleado || !this.nombreCompleto || !this.correo || !this.contrasena) {
      alert('Por favor, llena todos los campos.');
      return;
    }
    if (!this.terminosAceptados) {
      alert('Debes aceptar el Aviso de Privacidad para continuar.');
      return;
    }

    // 2. Enviar a Supabase
    this.cargando = true;
    const { data, error } = await this.supabaseService.registro(
      this.correo, 
      this.contrasena, 
      this.numeroEmpleado, 
      this.nombreCompleto
    );
    this.cargando = false;

    // 3. Manejo de respuesta
    if (error) {
      alert('Error al registrar: ' + error.message);
      console.error(error);
    } else {
      alert('Registro exitoso. Ahora puedes iniciar sesión.');
      this.router.navigate(['/login']); // Redirige al login tras el éxito
    }
  }
}