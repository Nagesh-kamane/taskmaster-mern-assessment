// @vitest-environment jsdom

import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchTasks } from '../api/tasks';
import { TaskList } from './TaskList';

vi.mock('../api/tasks', () => ({
  fetchTasks: vi.fn(),
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

describe('TaskList', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.clearAllMocks();
  });

  it('renders fetched tasks and omits empty descriptions', async () => {
    vi.mocked(fetchTasks).mockResolvedValue([
      {
        _id: 'task-1',
        title: 'Write tests',
        description: 'Cover the task list',
        completed: true,
      },
      {
        _id: 'task-2',
        title: 'Review changes',
        description: '',
        completed: false,
      },
    ]);

    await act(async () => {
      root.render(<TaskList />);
      await Promise.resolve();
    });

    const items = container.querySelectorAll('li');
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toContain('Write tests');
    expect(items[0].textContent).toContain('Cover the task list');
    expect(items[0].textContent).toContain('✓');
    expect(items[1].textContent).toContain('Review changes');
    expect(items[1].textContent).not.toContain('✓');
    expect(items[1].querySelectorAll('span')).toHaveLength(1);
    expect(items[1].querySelector('span')?.textContent).toBe('');
  });
});
