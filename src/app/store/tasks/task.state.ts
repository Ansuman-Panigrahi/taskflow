import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Task, TaskFilter } from '../../models/task.model';

export interface TasksState extends EntityState<Task> {
    filter: TaskFilter;
    loading: boolean;
    error: string | null;
}

export const tasksAdapter = createEntityAdapter<Task>({
    selectId: (task) => task.id,
    sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt),
});

export const initialTasksState: TasksState = tasksAdapter.getInitialState({
    filter: 'all',
    loading: false,
    error: null,
});