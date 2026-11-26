
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule
} from '@nativescript/angular';

import { TasksRoutingModule } from './tasks-routing.module';
import { TasksListComponent } from './tasks-list.component';
import { TaskFormComponent } from './task-form.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    TasksRoutingModule
  ],
  declarations: [
    TasksListComponent,
    TaskFormComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class TasksModule {}
