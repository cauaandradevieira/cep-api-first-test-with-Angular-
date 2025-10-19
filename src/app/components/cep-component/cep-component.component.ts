import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Address, AddresServiceService } from '../../services/addres-service.service';

@Component({
  selector: 'app-cep-component',
  imports: [],
  templateUrl: './cep-component.component.html',
  styleUrl: './cep-component.component.css'
})
export class CepComponentComponent {
  public httpService = inject(AddresServiceService);
  public address : Address | null = null; 

  get()
  {
    this.httpService.get().subscribe({
      next: (data) => this.address = data,
      error: (error) => console.log(error)
    })
  }
}
