import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseService } from '../services/supabase';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false // Mantenemos false para evitar el error NG6008
})
export class LoginPage {
  correo: string = '';
  contrasena: string = '';
  cargando: boolean = false;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  async iniciarSesion() {
    // 1. Validar que los campos no estén vacíos
    if (!this.correo || !this.contrasena) {
      alert('Por favor, ingresa tu correo y contraseña.');
      return;
    }

    // 2. Enviar petición a Supabase
    this.cargando = true;
    const { data, error } = await this.supabaseService.login(this.correo, this.contrasena);
    this.cargando = false;

    // 3. Verificar la respuesta
    if (error) {
      alert('Error de verificación: Credenciales incorrectas o usuario no registrado.');
      console.error('Detalles del error:', error.message);
    } else {
      alert('Verificación exitosa. Bienvenido a SmartWarehouse.');
      // Redirigir a la pantalla principal del almacén tras el éxito
      // this.router.navigate(['/home']); 
    }
  }
}