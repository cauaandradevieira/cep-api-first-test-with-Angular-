import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Address{
  bairro: string,
  estado: string,
  cep: string
}

@Injectable({
  providedIn: 'root'
})
export class AddresServiceService {

  private url: string = "https://viacep.com.br/ws/01001000/json/";

  constructor(private http: HttpClient) { }

  get(): Observable<Address>
  {
    return this.http.get<Address>(this.url);    
  }


}
