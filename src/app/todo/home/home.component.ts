import { Component, OnInit, ChangeDetectorRef, Inject, PLATFORM_ID, } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TodoService } from '../todo.service';
import { Todo } from '../../models/todo.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

declare var bootstrap: any;

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-todos',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  todos: Todo[] = [];
  selectedTodo: Todo = {
    id: 0,
    title: '',
    content: '',
    schedule: '',
    status: '',
    created_At: '',
  };

  constructor(
    private todoService: TodoService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  openEditModal(todo: Todo) {
    this.selectedTodo = { ...todo };
  }

  logOutButton() {
    this.router.navigate(['/auth/logout']);
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.todoService.getMyTodos().subscribe({
      next: todos => {
        this.todos = todos;
        this.cdr.markForCheck();
      },
      error: err => console.error(err),
    });
  }

  createTodo(title: string, content: string, schedule: string) {
    this.todoService.createMyTodo({
      title,
      content,
      schedule
    }).subscribe({
      next: newTodo => {
        // Update UI
        this.todos.unshift(newTodo);
        this.cdr.markForCheck();
        const modalEl = document.getElementById('createTodoModal');
        const modal = bootstrap.Modal.getInstance(modalEl) 
                      || new bootstrap.Modal(modalEl);
        modal.hide();
      },
      error: err => console.error(err)
    });
  }

  deleteTodo(id: number) {
    this.todoService.deleteMyTodo(id).subscribe({
      next: () => {
        window.location.reload();
      },
      error: err => {
        console.error(err);
      }
    })
  }

  editTodo() {
    this.todoService.editMyTodo(this.selectedTodo).subscribe({
      next: savedTodo => {
        // Update UI
        const index = this.todos.findIndex(t => t.id === savedTodo.id);
        if (index !== -1) {
          this.todos[index] = savedTodo;
        }
        this.cdr.markForCheck();
        const modalEl = document.getElementById('editTodoModal');
        const modal = bootstrap.Modal.getInstance(modalEl) 
                      || new bootstrap.Modal(modalEl);
        modal.hide();
      },
      error: err => console.error(err)
    });
  }
}