import { useEffect, useState } from 'react';
import { fetchTasks, type Task } from '../api/tasks';

export const TaskList = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetchTasks().then(setTasks);
  }, []);

  return (
    <ul>
      {tasks.map((t) => (
        <li key={t._id}>
          <strong>{t.title}</strong>{' '}
          {t.description && <span>{t.description}</span>}
          <span>{t.completed ? '✓' : ''}</span>
        </li>
      ))}
    </ul>
  );
};