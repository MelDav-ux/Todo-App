// src/redux/taskSlice.js
import { createSlice } from '@reduxjs/toolkit';

let nextId = 1;

// Charger les tâches depuis localStorage
const loadTasks = () => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        const parsed = JSON.parse(saved);
        nextId = parsed.reduce((max, t) => Math.max(max, t.id), 0) + 1;
        return parsed;
    }
    return [];
};

const taskSlice = createSlice({
    name: 'tasks',
    initialState: loadTasks(),
    reducers: {
        addTask: (state, action) => {
            state.push({ id: nextId++, ...action.payload });
        },
        toggleTask: (state, action) => {
            const task = state.find(t => t.id === action.payload);
            if (task) task.isDone = !task.isDone;
        },
        editTask: (state, action) => {
            const { id, description } = action.payload;
            const task = state.find(t => t.id === id);
            if (task) task.description = description;
        },
    },
});

export const { addTask, toggleTask, editTask } = taskSlice.actions;
export default taskSlice.reducer;
