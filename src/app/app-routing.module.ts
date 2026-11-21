import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard'; // Importar el Guard

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login', // Redirige al login
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'registro',
    loadChildren: () => import('./registro/registro.module').then( m => m.RegistroPageModule)
  },
  {
    path: 'aviso-privacidad',
    loadChildren: () => import('./aviso-privacidad/aviso-privacidad.module').then( m => m.AvisoPrivacidadPageModule)
  },
  {
    path: 'home', // Aquí está la ruta que causaba el error
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canActivate: [authGuard] // <-- ¡Aquí protegemos la ruta!
  },
  {
    path: 'incidencias',
    loadChildren: () => import('./incidencias/incidencias.module').then( m => m.IncidenciasPageModule)
  },
  {
    path: 'andenes',
    loadChildren: () => import('./andenes/andenes.module').then( m => m.AndenesPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }