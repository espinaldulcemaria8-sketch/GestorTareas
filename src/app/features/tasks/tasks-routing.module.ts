import { NgModule } from '@angular/core';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { TasksListComponent } from './tasks-list.component';
import { TaskFormComponent } from './task-form.component';

@NgModule({
  imports: [
    NativeScriptRouterModule.forChild([
      { path: '', component: TasksListComponent },
      { path: 'new', component: TaskFormComponent }
    ])
  ],
  exports: [NativeScriptRouterModule]
})
export class TasksRoutingModule {}
