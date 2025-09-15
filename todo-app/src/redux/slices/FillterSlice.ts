// /* eslint-disable @typescript-eslint/no-explicit-any */

import { createSlice } from "@reduxjs/toolkit";
import type { Priority } from "../../type";

// // Định nghĩa type cho filters

// export type Status = "All" | "Completed" | "Todo";
// export interface Filters {
//   search: string;
//   status: Status;
//   priority: string[];
// }
// // Định nghĩa type cho RootState
// export interface filltersState {
//   fillters: Filters;
// }

// // State khởi tạo
// const initState = {
//   search: "",
//   status: "All" as Status,
//   priority: [],
// };
// // Định nghĩa type cho action
// interface Action {
//   type: string;
//   payload?: any;
// }

// // Reducer
// const FilltersReducer = (state: Filters = initState, action: Action) => {
//   switch (action.type) {
//     case "fillters/search":
//       return {
//         ...state,
//         search: action.payload,
//       };
//     case "fillters/statusFilter":
//       return {
//         ...state,
//         status: action.payload,
//       };
//     case "fillters/priorityFilter":
//       return {
//         ...state,
//         priority: action.payload,
//       };
//     default:
//       return state;
//   }
// };

// export default FilltersReducer;

interface FillterState {
  search: string;
  status: "All" | "Completed" | "Todo";
  priority: Priority[];
}

const initialState: FillterState = {
  search: "",
  status: "All",
  priority: [],
};
export const filltersSlice = createSlice({
  name: "fillters",
  initialState,
  reducers: {
    searchFilter: (state, action) => {
      //mutation || IMMER : giúp viết code mutation vẫn đạt được kết quả imputation
      state.search = action.payload;
    }, //=> {type: "fillters/search", payload: "Learn"}
    statusFilter: (state, action) => {
      state.status = action.payload;
    },
    priorityFilter: (state, action) => {
      state.priority = action.payload;
    },
  },
});
