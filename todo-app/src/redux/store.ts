import { createStore } from "redux";
import rootReducer from "./reducer";
import { composeWithDevTools } from "@redux-devtools/extension";

// const rootReducer = (state = {}, action) => {
//   // handle actions and update state here
//   return state;
// };

const composeEnhancers = composeWithDevTools();

const store = createStore(rootReducer, composeEnhancers);

export type RootState = ReturnType<typeof store.getState>;
export default store;
