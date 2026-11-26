import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { TasksService } from './tasks.service';

@Component({
  selector: 'ns-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  title = '';

  constructor(private tasksService: TasksService, private location: Location) {}

  save(): void {
    if (!this.title.trim()) return;
    this.tasksService.add(this.title);
    this.location.back();
  }
}
