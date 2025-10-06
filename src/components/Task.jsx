import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/taskSlice';
import { useState } from 'react';

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: newDesc }));
    setEditMode(false);
  };

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="form-check">
        <input
          className="form-check-input"
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        {editMode ? (
          <input
            className="form-control"
            value={newDesc}
            onChange={e => setNewDesc(e.target.value)}
          />
        ) : (
          <label
            className={`form-check-label ${task.isDone ? 'text-decoration-line-through' : ''}`}
          >
            {task.description}
          </label>
        )}
      </div>
      <div>
        {editMode ? (
          <button className="btn btn-success btn-sm me-2" onClick={handleEdit}>
            Valider
          </button>
        ) : (
          <button className="btn btn-outline-secondary btn-sm me-2" onClick={() => setEditMode(true)}>
            Modifier
          </button>
        )}
      </div>
    </li>
  );
}
