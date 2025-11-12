import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  stations = ['Ahmedabad', 'Baroda', 'Bharuch', 'Surat', 'Mumbai'];

  routes = [
    {
      name: 'Ahmedabad to Mumbai',
      stations: ['Ahmedabad', 'Baroda', 'Bharuch', 'Surat', 'Mumbai'],
      seatMatrix: [
        { from: 'Ahmedabad', to: 'Baroda', available: 60 },
        { from: 'Baroda', to: 'Bharuch', available: 60 },
        { from: 'Bharuch', to: 'Surat', available: 60 },
        { from: 'Surat', to: 'Mumbai', available: 60 }
      ]
    },
    {
      name: 'Ahmedabad to Surat',
      stations: ['Ahmedabad', 'Baroda', 'Bharuch', 'Surat'],
      seatMatrix: [
        { from: 'Ahmedabad', to: 'Baroda', available: 60 },
        { from: 'Baroda', to: 'Bharuch', available: 60 },
        { from: 'Bharuch', to: 'Surat', available: 60 }
      ]
    }
  ];

  fromStation: string = '';
  toStation: string = '';
  seatsToBook: number = 1;
  searchResult: any[] = [];

  searchRoutes() {
    this.searchResult = this.routes.filter(route =>
      route.stations.includes(this.fromStation) &&
      route.stations.includes(this.toStation) &&
      route.stations.indexOf(this.fromStation) < route.stations.indexOf(this.toStation)
    );
  }

  getAvailableSeats(route: any, from: string, to: string): number {
    const fromIndex = route.stations.indexOf(from);
    const toIndex = route.stations.indexOf(to);
    if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) return 0;

    const affectedSegments = route.seatMatrix.slice(fromIndex, toIndex);
    return Math.min(...affectedSegments.map((seg: any) => seg.available));
  }

  bookSeats(route: any) {
    const fromIndex = route.stations.indexOf(this.fromStation);
    const toIndex = route.stations.indexOf(this.toStation);

    if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) {
      alert('Invalid stations selected');
      return;
    }

    const affectedSegments = route.seatMatrix.slice(fromIndex, toIndex);
    console.log(affectedSegments);
    
    const allAvailable = affectedSegments.every((seg: any) => seg.available >= this.seatsToBook);
    console.log('All segments have enough seats:', allAvailable);
    if (!allAvailable) {
      alert('Not enough seats available in one or more segments.');
      return;
    }

    affectedSegments.forEach((seg: any) => seg.available -= this.seatsToBook);
    alert(`✅ Successfully booked ${this.seatsToBook} seat(s)!`);
  }
}
