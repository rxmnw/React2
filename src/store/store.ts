import { configureStore } from "@reduxjs/toolkit";
import usersSlice  from "../reducers/todo";
 
export const store = configureStore({
  reducer: {
    users: usersSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;