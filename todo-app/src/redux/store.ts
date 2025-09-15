// import { createStore } from "redux";
// import rootReducer from "./reducer";
// import { composeWithDevTools } from "@redux-devtools/extension";

// const composeEnhancers = composeWithDevTools();

// const store = createStore(rootReducer, composeEnhancers);

// export default store;

import { configureStore } from "@reduxjs/toolkit";
import { todoListSlice } from "./slices/TodoSlice";
import { filltersSlice } from "./slices/FillterSlice";

export const store = configureStore({
  reducer: {
    todoList: todoListSlice.reducer,
    fillters: filltersSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
