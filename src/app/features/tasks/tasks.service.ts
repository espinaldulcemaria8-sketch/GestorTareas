import { Injectable } from '@angular/core';
import { Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private nextId = 3;
  private tasks: Task[] = [
    { id: 1, title: 'Revisar las clases', completed: false },
    { id: 2, title: 'Preparar la actividad', completed: true }
  ];

  getAll(): Task[] {
    return this.tasks;
  }

  add(title: string): void {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    this.tasks = [
      ...this.tasks,
      { id: this.nextId++, title: cleanTitle, completed: false }
    ];
  }

  toggle(id: number): void {
    this.tasks = this.tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  }
}
