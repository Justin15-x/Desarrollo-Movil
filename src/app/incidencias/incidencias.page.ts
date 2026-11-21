import { Component, ChangeDetectorRef } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { SupabaseService } from '../services/supabase';

@Component({
  selector: 'app-incidencias',
  templateUrl: './incidencias.page.html',
  styleUrls: ['./incidencias.page.scss'],
  standalone: false
})
export class IncidenciasPage {
  skuInput: string = '';
  descripcionVoz: string = '';
  fotoPreview: string | undefined;
  grabando: boolean = false;
  cargando: boolean = false;

  constructor(
    private supabaseService: SupabaseService,
    private cd: ChangeDetectorRef
  ) {}

  async tomarFotografia() {
    console.log('Intentando abrir la cámara...');
    try {
      const image = await Camera.getPhoto({
        quality: 70,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      console.log('Foto capturada con éxito');
      this.fotoPreview = image.dataUrl;
      this.cd.detectChanges();
    } catch (error) {
      console.error('El usuario canceló o hubo un error con la cámara:', error);
    }
  }

  iniciarDictado() {
    console.log('Iniciando micrófono...');
    // Soporte universal para Chrome, Edge, Firefox, Safari
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'es-MX';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        console.log('Micrófono encendido, escuchando...');
        this.grabando = true;
        this.cd.detectChanges();
      };

      recognition.onresult = (event: any) => {
        const textoDictado = event.results[0][0].transcript;
        console.log('Texto detectado:', textoDictado);
        this.descripcionVoz += textoDictado + ' ';
        this.cd.detectChanges();
      };

      recognition.onerror = (event: any) => {
        console.error('Error en el reconocimiento de voz:', event.error);
        alert('Error con el micrófono: ' + event.error);
      };

      recognition.onend = () => {
        console.log('Micrófono apagado');
        this.grabando = false;
        this.cd.detectChanges();
      };

      recognition.start();
    } else {
      alert('La API de voz no es compatible con este navegador. Usa Chrome o Edge.');
    }
  }

  async enviarReporte() {
    console.log('Iniciando subida a Supabase...');
    if (!this.fotoPreview || !this.skuInput || !this.descripcionVoz) {
      alert('Faltan datos. Toma la foto, dicta el reporte y escribe el SKU.');
      return;
    }

    this.cargando = true;
    try {
      console.log('Subiendo imagen al Storage...');
      const nombreArchivo = `evidencia_${new Date().getTime()}.jpg`;
      const urlFoto = await this.supabaseService.subirEvidenciaFotografica(this.fotoPreview, nombreArchivo);
      console.log('Imagen subida. URL:', urlFoto);

      console.log('Guardando registro en la Base de Datos...');
      await this.supabaseService.guardarIncidencia(this.skuInput, this.descripcionVoz, urlFoto);
      
      alert('Reporte subido con éxito a la nube.');
      this.limpiarFormulario();
    } catch (error: any) {
      console.error('Error completo de Supabase:', error);
      alert('Error al subir a Supabase: ' + error.message);
    } finally {
      this.cargando = false;
      this.cd.detectChanges();
    }
  }

  limpiarFormulario() {
    this.skuInput = '';
    this.descripcionVoz = '';
    this.fotoPreview = undefined;
  }
}