import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white fw-semibold">
        Task List
      </div>
      <ul class="list-group list-group-flush">
        <li 
          *ngFor="let task of tasks"
          class="list-group-item d-flex align-items-center"
          [class.completed]="task.completed"
        >
          <input 
            type="checkbox"
            class="form-check-input me-2"
            [checked]="task.completed"
            (change)="toggleTask(task.id)"
          />
          <span>{{ task.title }}</span>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .list-group-item {
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .list-group-item:hover {
      background: #f8f9fa;
    }
    .completed span {
      text-decoration: line-through;
      color: #6c757d;
    }
  `]
})
export class TaskListComponent {
  constructor(private taskService: TaskService) {}

  get tasks(): Task[] {
    return this.taskService.getTasks();
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }
}
