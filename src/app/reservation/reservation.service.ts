import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private url = 'http://localhost:3001';

  private reservations: Reservation[]=[];
  constructor(private http:HttpClient){
    
  }

  getReservations(): Observable<Reservation[]>{
    return this.http.get<Reservation[]>(this.url+"/reservations");
  }
  getReservation(id: string): Observable<Reservation>{
    return this.http.get<Reservation>(this.url+"/reservation/"+id)
  }
  deleteReservation(id:string): Observable<void>{
    return this.http.delete<void>(this.url+"/reservation/"+id);
  }
  addReservation(reservation: Reservation): Observable<void>{
     return this.http.post<void>(this.url+"/reservation", reservation);

  }
  updateReservation(id:string,updatedReservation: Reservation): Observable<void>{
    return this.http.put<void>(this.url+"/reservation/"+id, updatedReservation);
  } 
}
