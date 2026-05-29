import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-store',
  imports: [CommonModule],
  templateUrl: './store.html',
  styleUrl: './store.css'
})

export class Store {

  sucursales = [

    {
      nombre: "Cafe Aroma Centro",
      direccion: "Av. Principal 123 - Lima",
      horario: "8:00 am - 10:00 pm",
      telefono: "999 111 222",
      imagen: "https://media-cdn.tripadvisor.com/media/photo-s/17/81/66/57/entrada-principal-y-cafeteria.jpg"
    },

    {
      nombre: "Cafe Aroma Miraflores",
      direccion: "Calle Las Flores 456",
      horario: "9:00 am - 11:00 pm",
      telefono: "999 333 444",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1UOT98hi489-vRKEzrK4xaSsj8Ks61acwVQ&s"
    },

    {
      nombre: "Cafe Aroma San Isidro",
      direccion: "Av. Cafetal 789",
      horario: "7:00 am - 9:00 pm",
      telefono: "999 555 666",
      imagen: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/65/87/c7/caption.jpg?w=900&h=500&s=1"
    }

  ];

}