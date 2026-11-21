import { Component, OnInit } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import * as L from 'leaflet'; // Importamos la nueva API de mapas

@Component({
  selector: 'app-andenes',
  templateUrl: './andenes.page.html',
  styleUrls: ['./andenes.page.scss'],
  standalone: false
})
export class AndenesPage implements OnInit {
  mapa!: L.Map;
  cargando: boolean = true;
  latitud: number = 0;
  longitud: number = 0;

  constructor() {}

  ngOnInit() {
    this.cargarMapa();
  }

  async cargarMapa() {
    try {
      // 1. Obtener ubicación con Capacitor
      const coordinates = await Geolocation.getCurrentPosition();
      this.latitud = coordinates.coords.latitude;
      this.longitud = coordinates.coords.longitude;

      // 2. Esperar un milisegundo para que Angular renderice el HTML antes de inyectar el mapa
      setTimeout(() => {
        // Inicializar Leaflet apuntando al ID 'mapa-id'
        this.mapa = L.map('mapa-id').setView([this.latitud, this.longitud], 17);

        // Cargar los mosaicos (tiles) visuales desde OpenStreetMap (Gratis)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(this.mapa);

        // Arreglo para cargar el ícono nativo del marcador
        const iconoMarcador = L.icon({
          iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34]
        });

        // 3. Poner el marcador en nuestra ubicación
        L.marker([this.latitud, this.longitud], { icon: iconoMarcador }).addTo(this.mapa)
          .bindPopup('Mi Ubicación (Operador)')
          .openPopup();

        this.cargando = false;
      }, 100);

    } catch (error) {
      console.error('Error al cargar ubicación', error);
      alert('Error al obtener la ubicación. Verifica los permisos de GPS.');
      this.cargando = false;
    }
  }

  validarPresencia() {
    alert(`Presencia validada en andén (Lat: ${this.latitud}, Lng: ${this.longitud}).`);
  }
}