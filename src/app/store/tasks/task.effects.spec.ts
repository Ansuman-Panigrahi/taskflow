import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { TasksActions } from './task.action';
import { loadTasks$ } from './task.effects';

describe('Task Effects', () => {
  let actions$: Observable<Action>;

  beforeEach(() => {
    localStorage.clear();
  });

  it('dispatches loadTasksSuccess on loadTasks', () => {
    localStorage.setItem('taskflow_tasks', JSON.stringify([]));
    actions$ = of(TasksActions.loadTasks());

    TestBed.configureTestingModule({
      providers: [provideMockActions(() => actions$)],
    });

    TestBed.runInInjectionContext(() => {
      loadTasks$().subscribe((action) => {
        expect(action).toEqual(TasksActions.loadTasksSuccess({ tasks: [] }));
      });
    });
  });
});
