import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { PokeResponse } from './interfaces/poke-responce.interface';

@Injectable()
export class SeedService {


  async executeSeed(){
    const { data } = await axios.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=1');

    data.results.forEach(({name,url}) =>{

      const segments = url.split('/');

      const no=  +segments [segments.length - 2];
      console.log(segments,no )
    })

    return data.results;
  }
}
