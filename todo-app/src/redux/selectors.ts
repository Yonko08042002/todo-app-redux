import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export const searchSelector = (state: RootState) => state.fillters.search;
export const todoListSelector = (state: RootState) => state.todoList;
export const statusSelector = (state: RootState) => state.fillters.status;
export const prioritySelector = (state: RootState) => state.fillters.priority;

// export const todoListSelector = (state: RootState) => {
//   const searchText = searchSelector(state);
//   const todoRemaning = state.todoList.filter((todo) => {
//     return todo.name.includes(searchText);
//   });
//   return todoRemaning;
// };

//reselect
export const todoRemaningSelector = createSelector(
  todoListSelector,
  searchSelector,
  statusSelector,
  prioritySelector,
  (todoList, searchText, status, proiority) => {
    return todoList.filter((todo) => {
      if (status === "All") {
        return proiority.length > 0
          ? proiority.includes(todo.priority) && todo.name.includes(searchText)
          : todo.name.includes(searchText);
      }
      return (
        todo.name.includes(searchText) &&
        (proiority.length > 0 ? proiority.includes(todo.priority) : true) &&
        (status === "Completed" ? todo.compeleted : !todo.compeleted)
      );
    });
  }
);
