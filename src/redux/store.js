import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./slices/taskSlice";
import expenseReducer from "./slices/expenseSlice";
import noteReducer from "./slices/noteSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
    expenses: expenseReducer,
    notes: noteReducer,
    user: userReducer,
  },
});