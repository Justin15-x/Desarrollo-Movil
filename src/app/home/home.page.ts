import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseService } from '../services/supabase';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {
  
  constructor(
    private supabaseService: SupabaseService,
    private router: Router
  ) {}

  async salir() {
    try {
      await this.supabaseService.cerrarSesion();
      this.router.navigate(['/login'], { replaceUrl: true });
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}