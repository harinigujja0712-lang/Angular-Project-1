import { NgFor } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodosService } from '../../services/todos.service';
import { catchError, filter } from 'rxjs';
import { FilterTodosPipe } from '../../pipes/filter-todos.pipe';

export interface todoItem {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [FormsModule, NgFor, FilterTodosPipe],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.css'
})
export class TodosComponent implements OnInit {
  todoService = inject(TodosService);
  todoItems: any[] = [];

  searchTerm: string = '';

  title = 'project-todo';

  newTask: string = '';

  ngOnInit(): void {
    this.todoService.getTodosFromApi().pipe(
      catchError((error) => {
        console.error('Error fetching todos:', error);
        return [];
      })
    ).subscribe((data)=>{
      this.todoItems = data;
      console.log(this.todoItems);
    })
  }

  addTask() {
    if(this.newTask.trim() !== ''){
      const newtodoItem : todoItem = {
        id: Date.now(),
        title: this.newTask,
        completed: false
      }
      this.todoItems = [...this.todoItems, newtodoItem];
      this.newTask = '';
      console.log(this.todoItems);
    }
  }

  deleteTask(id: number) {
    this.todoItems = this.todoItems.filter(item => item.id !== id);
  }

  toggleCompleted(id: number) {
    const item = this.todoItems.find(item => item.id === id); // 👈 find by id
    if (item) {
      item.completed = !item.completed;
      //this.todoItems = [...this.todoItems]; // 👈 trigger change detection for pipe
    }
  }    
}
