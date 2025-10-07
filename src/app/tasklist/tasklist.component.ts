import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card shadow-sm mb-4">
      <div class="card-header bg-primary text-white fw-semibold text-center">
        Task List
      </div>

      <ul class="list-group list-group-flush">
        <li 
          *ngFor="let task of tasks"
          class="list-group-item task-item"
          [class.completed]="task.completed"
        >
          <span class="task-title">{{ task.title }}</span>

          <div class="task-actions">
            <button 
              class="btn btn-sm rounded-circle me-2"
              [ngClass]="task.completed ? 'btn-success' : 'btn-outline-success'"
              (click)="toggleTask(task.id)"
              title="Mark as done"
            >
              ✔
            </button>
            <button 
              class="btn btn-sm btn-outline-danger rounded-circle"
              (click)="deleteTask(task.id)"
              title="Delete Task"
            >
              🗑
            </button>
          </div>
        </li>

        <li *ngIf="tasks.length === 0" class="list-group-item text-center text-muted">
          No tasks yet.
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .task-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: background 0.2s ease;
    }

    .task-item:hover {
      background: #f8f9fa;
    }

    .task-title {
      flex: 1;
      word-break: break-word;
    }

    .task-actions {
      display: flex;
      align-items: center;
    }

    .completed .task-title {
      text-decoration: line-through;
      color: #6c757d;
    }

    button {
      width: 32px;
      height: 32px;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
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

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }
}
