import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4"> Ma liste de tâches</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
