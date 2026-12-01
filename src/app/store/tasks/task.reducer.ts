import { createFeature, createReducer, on } from '@ngrx/store';
import { TasksActions } from './task.action';
import { initialTasksState, tasksAdapter } from './task.state';

export const tasksFeature = createFeature({
    name: 'tasks',
    reducer: createReducer(
        initialTasksState,

        // Load
        on(TasksActions.loadTasks, (state) => ({
            ...state,
            loading: true,
            error: null,
        })),
        on(TasksActions.loadTasksSuccess, (state, { tasks }) =>
            tasksAdapter.setAll(tasks, { ...state, loading: false })
        ),
        on(TasksActions.loadTasksFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error,
        })),

        // Add
        on(TasksActions.addTask, (state) => ({ ...state, loading: true, error: null })),
        on(TasksActions.addTaskSuccess, (state, { task }) =>
            tasksAdapter.addOne(task, { ...state, loading: false })
        ),
        on(TasksActions.addTaskFailure, (state, { error }) => ({
            ...state,
            loading: false,
            error,
        })),

        // Toggle
        on(TasksActions.toggleTaskSuccess, (state, { task }) =>
            tasksAdapter.updateOne({ id: task.id, changes: task }, state)
        ),
        on(TasksActions.toggleTaskFailure, (state, { error }) => ({
            ...state,
            error,
        })),

        // Delete
        on(TasksActions.deleteTaskSuccess, (state, { id }) =>
            tasksAdapter.removeOne(id, state)
        ),
        on(TasksActions.deleteTaskFailure, (state, { error }) => ({
            ...state,
            error,
        })),

        // Filter
        on(TasksActions.setFilter, (state, { filter }) => ({
            ...state,
            filter,
        }))
    ),
});