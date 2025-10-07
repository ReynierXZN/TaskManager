import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="summary">
      <p>Total tasks: {{ totalTasks }}</p>
      <p>Completed: {{ completedTasks }}</p>
      <p>Remaining: {{ remainingTasks }}</p>
    </div>
  `,
  styles: [`
    .summary { 
      margin-top: 20px; 
      font-weight: bold; 
      background: #f8f9fa;
      padding: 10px;
      border-radius: 8px;
      width: fit-content;
    }
    p { margin: 5px 0; }
  `]
})
export class SummaryComponent {
  constructor(private taskService: TaskService) {}

  get totalTasks(): number {
    return this.taskService.getTotalTasks();
  }

  get completedTasks(): number {
    return this.taskService.getCompletedTasks();
  }

  get remainingTasks(): number {
    return this.taskService.getRemainingTasks();
  }
}
