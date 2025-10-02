import { Component } from '@angular/core';
import { TaskFormComponent } from './taskform/taskform.component';
import { TaskListComponent } from './tasklist/tasklist.component'
import { SummaryComponent } from  './tasksummary/tasksummary.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent, SummaryComponent],
  template: `
    <div class="container">
      <h1>Task Manager</h1>
      <app-task-form></app-task-form>
      <app-task-list></app-task-list>
      <app-summary></app-summary>
    </div>
  `,
  styles: [`
    .container { width: 400px; margin: 40px auto; font-family: Arial, sans-serif; }
    h1 { text-align: center; margin-bottom: 20px; }
  `]
})
export class AppComponent {}
