import { Task } from '../../models/task.model';
import { selectFilteredTasks, selectTaskCounts } from './task.selectors';

describe('Task Selectors', () => {
  const tasks: Task[] = [
    { id: '1', title: 'Active', completed: false, priority: 'medium', createdAt: '2026-01-01' },
    { id: '2', title: 'Done', completed: true, priority: 'low', createdAt: '2026-01-02' },
  ];

  it('returns all tasks when filter is all', () => {
    const result = selectFilteredTasks.projector(tasks, 'all');
    expect(result).toHaveLength(2);
  });

  it('filters active tasks', () => {
    const result = selectFilteredTasks.projector(tasks, 'active');
    expect(result.map((t) => t.id)).toEqual(['1']);
  });

  it('filters completed tasks', () => {
    const result = selectFilteredTasks.projector(tasks, 'completed');
    expect(result.map((t) => t.id)).toEqual(['2']);
  });

  it('computes task counts', () => {
    expect(selectTaskCounts.projector(tasks)).toEqual({
      total: 2,
      active: 1,
      completed: 1,
    });
  });
});
