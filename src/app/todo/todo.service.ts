import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';
import { TokenStorage } from '../auth/token.storage';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TodoService {

  constructor(
    private http: HttpClient,
  ) {}

  getMyTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${environment.apiUrl}/Todos`);
  }

  createMyTodo(data: any): Observable<Todo> {
    return this.http.post<Todo>(`${environment.apiUrl}/Todos/create`, data);
  }

  deleteMyTodo(id: number): Observable<Todo> {
    return this.http.delete<Todo>(`${environment.apiUrl}/Todos/delete/${id}`);
  }

  editMyTodo(data: any): Observable<Todo> {
    return this.http.put<Todo>(`${environment.apiUrl}/Todos/edit`, data);
  }
}