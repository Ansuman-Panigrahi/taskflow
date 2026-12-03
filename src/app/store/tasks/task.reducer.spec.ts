import { Task } from '../../models/task.model';
import { TasksActions } from './task.action';
import { tasksFeature } from './task.reducer';
import { initialTasksState } from './task.state';

describe('tasksFeature reducer', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Write NgRx tests',
    completed: false,
    priority: 'high',
    createdAt: '2026-01-01T00:00:00.000Z',
  };

  it('sets loading true on loadTasks', () => {
    const state = tasksFeature.reducer(initialTasksState, TasksActions.loadTasks());
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('populates entities on loadTasksSuccess', () => {
    const state = tasksFeature.reducer(
      initialTasksState,
      TasksActions.loadTasksSuccess({ tasks: [mockTask] }),
    );
    expect(state.loading).toBe(false);
    expect(state.ids).toEqual(['1']);
    expect(state.entities['1']).toEqual(mockTask);
  });

  it('adds a task on addTaskSuccess', () => {
    const state = tasksFeature.reducer(
      initialTasksState,
      TasksActions.addTaskSuccess({ task: mockTask }),
    );
    expect(state.ids).toEqual(['1']);
    expect(state.entities['1']).toEqual(mockTask);
  });

  it('updates a task on toggleTaskSuccess', () => {
    const loaded = tasksFeature.reducer(
      initialTasksState,
      TasksActions.loadTasksSuccess({ tasks: [mockTask] }),
    );
    const updated = { ...mockTask, completed: true };
    const state = tasksFeature.reducer(loaded, TasksActions.toggleTaskSuccess({ task: updated }));
    expect(state.entities['1']?.completed).toBe(true);
  });

  it('removes a task on deleteTaskSuccess', () => {
    const loaded = tasksFeature.reducer(
      initialTasksState,
      TasksActions.loadTasksSuccess({ tasks: [mockTask] }),
    );
    const state = tasksFeature.reducer(loaded, TasksActions.deleteTaskSuccess({ id: '1' }));
    expect(state.ids).toEqual([]);
  });

  it('updates filter on setFilter', () => {
    const state = tasksFeature.reducer(
      initialTasksState,
      TasksActions.setFilter({ filter: 'completed' }),
    );
    expect(state.filter).toBe('completed');
  });
});
