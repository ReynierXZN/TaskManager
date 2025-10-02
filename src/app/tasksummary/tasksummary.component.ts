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
    </div>
  `,
  styles: [`
    .summary { margin-top: 20px; font-weight: bold; }
  `]
})
export class SummaryComponent {
  constructor(private taskService: TaskService) {}

  get totalTasks(): number {
    return this.taskService.getTotalTasks();
  }
}
