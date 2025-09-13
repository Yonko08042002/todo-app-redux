import type { Todo } from "./slices/TodoSlice";

export const addTodo = (data: Todo) => ({
  type: "todoList/addTodo",
  payload: data,
});

export const toggleStatus = (todoId: string) => ({
  type: "todoList/toggleStatus",
  payload: todoId,
});

export const searchFilter = (text: string) => ({
  type: "fillters/search",
  payload: text,
});

export const statusFilter = (status: string) => ({
  type: "fillters/statusFilter",
  payload: status,
});

export const priorityFilter = (priority: string[]) => ({
  type: "fillters/priorityFilter",
  payload: priority,
});
// action creators => function
