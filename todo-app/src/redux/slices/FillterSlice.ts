/* eslint-disable @typescript-eslint/no-explicit-any */

// Định nghĩa type cho filters

export type Status = "All" | "Completed" | "Todo";
export interface Filters {
  search: string;
  status: Status;
  priority: string[];
}
// Định nghĩa type cho RootState
export interface filltersState {
  fillters: Filters;
}

// State khởi tạo
const initState = {
  search: "",
  status: "All" as Status,
  priority: [],
};
// Định nghĩa type cho action
interface Action {
  type: string;
  payload?: any;
}

// Reducer
const FilltersReducer = (state: Filters = initState, action: Action) => {
  switch (action.type) {
    case "fillters/search":
      return {
        ...state,
        search: action.payload,
      };
    case "fillters/statusFilter":
      return {
        ...state,
        status: action.payload,
      };
    case "fillters/priorityFilter":
      return {
        ...state,
        priority: action.payload,
      };
    default:
      return state;
  }
};

export default FilltersReducer;
