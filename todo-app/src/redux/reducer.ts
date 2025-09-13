import { combineReducers } from "redux";
import TodoListReducer from "./slices/TodoSlice";
import FilltersReducer from "./slices/FillterSlice";

const rootReducer = combineReducers({
  todoList: TodoListReducer,
  fillters: FilltersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
