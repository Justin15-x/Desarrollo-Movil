import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SupabaseService } from '../services/supabase';

export const authGuard: CanActivateFn = async (route, state) => {
  const supabaseService = inject(SupabaseService);
  const router = inject(Router);

  // Verificamos si existe una sesión activa en Supabase
  const session = await supabaseService.getSession();

  if (session) {
    return true; // Si hay sesión, dejamos pasar al usuario a la página
  } else {
    router.navigate(['/login']); // Si no, lo pateamos al login
    return false;
  }
};