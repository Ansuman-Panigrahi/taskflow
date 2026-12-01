import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { TaskFilter, TaskPriority } from '../../models/task.model';
import { TasksActions } from '../../store/tasks/task.action';
import {
  selectFilteredTasks,
  selectTaskCounts,
  selectTaskFilter,
  selectTasksError,
  selectTasksLoading,
} from '../../store/tasks/task.selectors';
import { TaskForm } from '../task-form/task-form';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  imports: [TaskForm, TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  private readonly store = inject(Store);
  readonly filters: TaskFilter[] = ['all', 'active', 'completed'];

  readonly filter = this.store.selectSignal(selectTaskFilter);
  readonly filteredTasks = this.store.selectSignal(selectFilteredTasks);
  readonly counts = this.store.selectSignal(selectTaskCounts);
  readonly loading = this.store.selectSignal(selectTasksLoading);
  readonly error = this.store.selectSignal(selectTasksError);

  ngOnInit(): void {
    this.store.dispatch(TasksActions.loadTasks());
  }

  onFilterChange(filter: TaskFilter): void {
    this.store.dispatch(TasksActions.setFilter({ filter }));
  }

  onAddTask(event: { title: string; priority: TaskPriority }): void {
    this.store.dispatch(TasksActions.addTask({ title: event.title, priority: event.priority }));
  }

  onToggleTask(id: string): void {
    this.store.dispatch(TasksActions.toggleTask({ id }));
  }

  onDeleteTask(id: string): void {
    this.store.dispatch(TasksActions.deleteTask({ id }));
  }
}
