import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Task, TaskFilter, TaskPriority } from '../../models/task.model';

export const TasksActions = createActionGroup({
    source: 'Tasks',
    events: {
        // UI / Command Events
        'Load Tasks': emptyProps(),
        'Add Task': props<{ title: string; priority: TaskPriority }>(),
        'Toggle Task': props<{ id: string }>(),
        'Delete Task': props<{ id: string }>(),
        'Set Filter': props<{ filter: TaskFilter }>(),

        // API Result Events
        'Load Tasks Success': props<{ tasks: Task[] }>(),
        'Load Tasks Failure': props<{ error: string }>(),
        'Add Task Success': props<{ task: Task }>(),
        'Add Task Failure': props<{ error: string }>(),
        'Toggle Task Success': props<{ task: Task }>(),
        'Toggle Task Failure': props<{ error: string }>(),
        'Delete Task Success': props<{ id: string }>(),
        'Delete Task Failure': props<{ error: string }>(),
    },
});