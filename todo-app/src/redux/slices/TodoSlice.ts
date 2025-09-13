/* eslint-disable @typescript-eslint/no-explicit-any */
// Định nghĩa type cho 1 todo
export type Priority = "High" | "Medium" | "Low";
export interface Todo {
  id: string;
  name: string;
  compeleted: boolean;
  priority: Priority;
}

// Định nghĩa type cho RootState
export interface TodoState {
  todoList: Todo[];
}

// State khởi tạo
const initState = [
  { id: "1", name: "Learn React", compeleted: false, priority: "High" },
  { id: "2", name: "Learn Redux", compeleted: true, priority: "Medium" },
  { id: "3", name: "Learn JavaScript", compeleted: true, priority: "Low" },
];

// Định nghĩa type cho action
interface Action {
  type: string;
  payload?: any;
}

// Reducer
const TodoListReducer = (state = initState, action: Action) => {
  switch (action.type) {
    case "todoList/addTodo":
      return [...state, action.payload];
    case "todoList/toggleStatus":
      return state.map((todo) => {
        if (todo.id === action.payload) {
          return { ...todo, compeleted: !todo.compeleted };
        }
        return todo;
      });
    default:
      return state;
  }
};

export default TodoListReducer;
