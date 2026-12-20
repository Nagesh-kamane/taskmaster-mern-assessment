import { AddTaskForm } from './components/AddTaskForm';
import { TaskList } from './components/TaskList';
import './App.css';

function App() {
  return (
    <main>
      <h1>TaskMaster</h1>
      <AddTaskForm />
      <TaskList />
    </main>
  );
}

export default App;
