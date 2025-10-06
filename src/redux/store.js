// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import taskReducer from './taskSlice';

// Fonction de sauvegarde
const saveTasks = store => next => action => {
    const result = next(action);
    const state = store.getState();
    localStorage.setItem('tasks', JSON.stringify(state.tasks));
    return result;
};

export const store = configureStore({
    reducer: {
        tasks: taskReducer,
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().concat(saveTasks),
});
