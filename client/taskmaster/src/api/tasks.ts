import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

export interface Task {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
}

export const fetchTasks = async (): Promise<Task[]> => {
  const { data } = await axios.get<Task[]>(API_URL);
  return data;
};

export const createTask = async (title: string, description = ''): Promise<Task> => {
  const { data } = await axios.post<Task>(API_URL, { title, description });
  return data;
};

export const updateTask = async (
  id: string,
  title: string,
  description: string
): Promise<Task> => {
  const { data } = await axios.put<Task>(`${API_URL}/${id}`, { title, description });
  return data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const toggleTask = async (id: string, completed: boolean): Promise<Task> => {
  const { data } = await axios.patch<Task>(`${API_URL}/${id}`, { completed });
  return data;
};
