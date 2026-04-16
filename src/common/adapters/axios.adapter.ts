import axios, { AxiosInstance } from "axios";
import { HttpAdapter } from "../interfaces/httm-adapter.interface";
import { Injectable } from "@nestjs/common";

@Injectable()
export class AxiosAdapter implements HttpAdapter{
    
    private axios: AxiosInstance =axios;

    async get<T>(url: string): Promise<any> {
        try {
            const {data} = await this.axios.get<T>(url);

            return data;
        } catch (error) {
            throw new Error('This is an error - Check Logs');
        }
    }
    
}