import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/todos/todoSlice";

// load from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("todosState");
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (e) {
    return undefined;
  }
};

// save to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("todosState", serializedState);
  } catch (e) {
    // Ignore write error
  }
};

const preloadedState = loadState();

const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  preloadedState, // 👈 همین
});

store.subscribe(() => {
  saveState({
    todos: store.getState().todos,
  });
});

export default store;
