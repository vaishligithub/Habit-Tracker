import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import habitsReducer from "../features/habits/habitSlice";
import logsReducer from "../features/logs/logSlice";
import dashboardReducer from "../features/dashboard/dashboardSlice";

export const store = configureStore({
  reducer: { auth: authReducer, habits: habitsReducer, logs: logsReducer, dashboard: dashboardReducer }
});
