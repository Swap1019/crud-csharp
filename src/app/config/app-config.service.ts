// src/app/config/app-config.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AppConfigService {
    private config!: { apiUrl: string };

    constructor(private http: HttpClient) {}

    load(): Promise<void> {
        return firstValueFrom(
        this.http.get<{ apiUrl: string }>('/assets/config.json')
        ).then(config => {
        this.config = config;
        });
    }

    get apiUrl(): string {
        if (!this.config) {
        throw new Error('AppConfig not loaded');
        }
        return this.config.apiUrl;
    }
}