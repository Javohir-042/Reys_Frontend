import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./reducers/userSlice"; 
import { api } from "./service/api";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    [api.reducerPath]: api.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
