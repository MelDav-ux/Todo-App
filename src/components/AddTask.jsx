import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/taskSlice';

export default function AddTask() {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim()) {
      dispatch(addTask({ description, isDone: false }));
      setDescription('');
    }
  };

  return (
    <div className="input-group mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Nouvelle tâche..."
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleAdd}>
        Ajouter
      </button>
    </div>
  );
}
