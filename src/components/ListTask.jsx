import { useSelector } from 'react-redux';
import Task from './Task';
import { useState } from 'react';

export default function ListTask() {
  const tasks = useSelector(state => state.tasks);
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter(task =>
    filter === 'done' ? task.isDone :
    filter === 'notDone' ? !task.isDone :
    true
  );

  return (
    <div>
      <div className="btn-group mb-3">
        <button className="btn btn-outline-dark" onClick={() => setFilter('all')}>Toutes</button>
        <button className="btn btn-outline-success" onClick={() => setFilter('done')}>Faites</button>
        <button className="btn btn-outline-danger" onClick={() => setFilter('notDone')}>Pas faites</button>
      </div>
      <ul className="list-group">
        {filteredTasks.map(task => (
          <Task key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
