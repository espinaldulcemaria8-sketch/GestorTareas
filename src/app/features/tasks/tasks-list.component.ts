import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { TasksService } from './tasks.service';
import { Task } from './task.model';

@Component({
  selector: 'ns-tasks-list',
  templateUrl: './tasks-list.component.html',
  styleUrls: ['./tasks-list.component.css']
})
export class TasksListComponent implements OnInit {
  tasks: Task[] = [];
  platformMessage = '';

  constructor(private tasksService: TasksService) {}

  ngOnInit(): void {
    this.tasks = this.tasksService.getAll();

    // Este valor solo se asigna cuando la aplicación corre en Android.
    if (isAndroid) {
      this.platformMessage = 'Vista optimizada para Android';
    }
  }

  toggleTask(id: number): void {
    this.tasksService.toggle(id);
    this.tasks = this.tasksService.getAll();
  }
}
