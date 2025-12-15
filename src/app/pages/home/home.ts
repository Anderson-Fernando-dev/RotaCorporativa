import { Component } from '@angular/core';
import { Header } from "../../components/header/header";
import { Banner } from "../../components/banner/banner";
import { Footer } from "../../components/footer/footer";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [Header, Banner, Footer, ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

   perfil: FormGroup;

  constructor(private fb: FormBuilder) {
    this.perfil = this.fb.group({
      dataIn: ['', Validators.required],
      day: ['', Validators.required],
      service: ['', Validators.required]
    });
  }

  

  enviarMensagem() {
    if (this.perfil.valid) {
      const formData = this.perfil.value;
      const url = `https://wa.me/974110766?text=Reserva%20de%20Transporte%0A
        Data%20Para%20Serviço:%20${encodeURIComponent(formData.dataIn)}%0A
        Dias%20de%20Reservados:%20${encodeURIComponent(formData.day)}%0A
        Tipo%20de%20Serviço:%20${encodeURIComponent(formData.service)}`;

      window.open(url, '_blank');
    }
  }


}
