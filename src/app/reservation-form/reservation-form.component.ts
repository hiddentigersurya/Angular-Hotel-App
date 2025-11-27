import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OnInit } from '@angular/core';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';
import { Router, ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-reservation-form',
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.css']
})
export class ReservationFormComponent implements OnInit{

  reservationForm: FormGroup = new FormGroup({});

constructor(private formBuilder: FormBuilder, 
  private reservationService:ReservationService,
private router:Router,
private activatedRoute: ActivatedRoute
){

}

  ngOnInit(): void {
    this.reservationForm = this.formBuilder.group({
      checkInDate:['', Validators.required],
      checkOutDate:['', Validators.required],
      guestName:['', Validators.required],
      guestEmail:['', [Validators.required, Validators.email]],
      roomNumber:['', Validators.required],
    })

    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if(id){
      this.reservationService.getReservation(id).subscribe(reservation1 => {
        if(reservation1){
          this.reservationForm.patchValue(reservation1);
          console.log(reservation1);
        }
      })
      
    }
  }

  onSubmit(){
    if(this.reservationForm.valid){
      let resrvation: Reservation = this.reservationForm.value;
      let id = this.activatedRoute.snapshot.paramMap.get('id');
      if (id) {
        this.reservationService.updateReservation(id, resrvation).subscribe(()=>{
          console.log("Update request processed.");
        })
      }else{
        this.reservationService.addReservation(resrvation).subscribe(() => {
          console.log('Add request processed.');
        });
      }

      this.router.navigate(['/list']);
    }
  }

}
