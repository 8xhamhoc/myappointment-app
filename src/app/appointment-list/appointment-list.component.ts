import { Appointment } from './../models/appointment';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {

  newAppointmentTitle : string = "";
  newAppointmentDate : Date = new Date();

  ngOnInit() : void {
    let storedAppointments = localStorage.getItem("appointments");
    if (storedAppointments) {
      this.appointments = JSON.parse(storedAppointments);
    }
  }

  appointments: Appointment[] = [];

  addAppointment() : void {
    if (this.newAppointmentTitle.trim().length && this.newAppointmentDate) {
      let newAppointment: Appointment = {
        id: Date.now(),
        title: this.newAppointmentTitle,
        date: this.newAppointmentDate
      };
      this.appointments.push(newAppointment);
      this.newAppointmentTitle = "";
      this.newAppointmentDate = new Date();
      localStorage.setItem("appointments", JSON.stringify(this.appointments));
      alert("Appointment added successfully! Total appointments: " + this.appointments.length);
    }
    
  }

  deleteAppointment(index: number) : void {
    this.appointments.slice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(this.appointments));
  }
}
