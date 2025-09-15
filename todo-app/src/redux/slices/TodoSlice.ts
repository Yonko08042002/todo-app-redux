// /* eslint-disable @typescript-eslint/no-explicit-any */
// // Định nghĩa type cho 1 todo

// Định nghĩa type cho RootState

// // State khởi tạo
// const initState = [
//   { id: "1", name: "Learn React", compeleted: false, priority: "High" },
//   { id: "2", name: "Learn Redux", compeleted: true, priority: "Medium" },
//   { id: "3", name: "Learn JavaScript", compeleted: true, priority: "Low" },
// ];

// // Định nghĩa type cho action
// interface Action {
//   type: string;
//   payload?: any;
// }

// // Reducer
// const TodoListReducer = (state = initState, action: Action) => {
//   switch (action.type) {
//     case "todoList/addTodo":
//       return [...state, action.payload];
//     case "todoList/toggleStatus":
//       return state.map((todo) => {
//         if (todo.id === action.payload) {
//           return { ...todo, compeleted: !todo.compeleted };
//         }
//         return todo;
//       });
//     default:
//       return state;
//   }
// };

// export default TodoListReducer;

import { createSlice } from "@reduxjs/toolkit";

export const todoListSlice = createSlice({
  name: "todoList",
  initialState: [
    { id: "1", name: "Learn React", compeleted: false, priority: "High" },
    { id: "2", name: "Learn Redux", compeleted: true, priority: "Medium" },
    { id: "3", name: "Learn JavaScript", compeleted: true, priority: "Low" },
  ],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    }, //action creator
    toggleStatus: (state, action) => {
      const currentTodo = state.find((todo) => todo.id === action.payload);
      if (currentTodo) {
        currentTodo.compeleted = !currentTodo.compeleted;
      }
    },
  },
});
