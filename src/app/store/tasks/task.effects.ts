import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, concatMap, map, mergeMap, of, switchMap } from 'rxjs';
import { Task } from '../../models/task.model';
import { TasksActions } from './task.action';

const STORAGE_KEY = 'taskflow_tasks';

export const loadTasks$ = createEffect(
    (actions$ = inject(Actions)) =>
        actions$.pipe(
            ofType(TasksActions.loadTasks),
            switchMap(() => {
                try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    const tasks: Task[] = raw ? JSON.parse(raw) : [];
                    return of(TasksActions.loadTasksSuccess({ tasks: Array.isArray(tasks) ? tasks : [] }));
                } catch {
                    return of(TasksActions.loadTasksFailure({ error: 'Failed to load tasks.' }));
                }
            })
        ),
    { functional: true }
);

export const addTask$ = createEffect(
    (actions$ = inject(Actions)) =>
        actions$.pipe(
            ofType(TasksActions.addTask),
            concatMap(({ title, priority }) => {
                const newTask: Task = {
                    id: crypto.randomUUID(),
                    title: title.trim(),
                    completed: false,
                    priority,
                    createdAt: new Date().toISOString(),
                };
                try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    const existing: Task[] = raw ? JSON.parse(raw) : [];
                    localStorage.setItem(STORAGE_KEY, JSON.stringify([newTask, ...existing]));
                    return of(TasksActions.addTaskSuccess({ task: newTask })).pipe(
                        catchError(() => of(TasksActions.addTaskFailure({ error: 'Failed to save task.' })))
                    );
                } catch {
                    return of(TasksActions.addTaskFailure({ error: 'Failed to save task.' }));
                }
            })
        ),
    { functional: true }
);

export const toggleTask$ = createEffect(
    (actions$ = inject(Actions)) =>
        actions$.pipe(
            ofType(TasksActions.toggleTask),
            mergeMap(({ id }) => {
                try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    const tasks: Task[] = raw ? JSON.parse(raw) : [];
                    const target = tasks.find((t) => t.id === id);
                    if (!target) {
                        return of(TasksActions.toggleTaskFailure({ error: 'Task not found.' }));
                    }
                    const updated: Task = { ...target, completed: !target.completed };
                    localStorage.setItem(
                        STORAGE_KEY,
                        JSON.stringify(tasks.map((t) => (t.id === id ? updated : t)))
                    );
                    return of(TasksActions.toggleTaskSuccess({ task: updated }));
                } catch {
                    return of(TasksActions.toggleTaskFailure({ error: 'Failed to update task.' }));
                }
            })
        ),
    { functional: true }
);

export const deleteTask$ = createEffect(
    (actions$ = inject(Actions)) =>
        actions$.pipe(
            ofType(TasksActions.deleteTask),
            mergeMap(({ id }) => {
                try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    const tasks: Task[] = raw ? JSON.parse(raw) : [];
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.filter((t) => t.id !== id)));
                    return of(TasksActions.deleteTaskSuccess({ id }));
                } catch {
                    return of(TasksActions.deleteTaskFailure({ error: 'Failed to delete task.' }));
                }
            })
        ),
    { functional: true }
);