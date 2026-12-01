import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api";

export const fetchLogs = createAsyncThunk("logs/fetch", async (habitId, { rejectWithValue }) => {
  try { return { habitId, data: await api.get(`/logs/${habitId}`) }; } catch (error) { return rejectWithValue(error.message); }
});
export const toggleLog = createAsyncThunk("logs/toggle", async ({ habitId, date }, { rejectWithValue }) => {
  try { return { habitId, data: await api.post(`/logs/${habitId}`, { date }) }; } catch (error) { return rejectWithValue(error.message); }
});
export const setLogStatus = createAsyncThunk("logs/setStatus", async ({ habitId, date, status }, { rejectWithValue }) => {
  try { return { habitId, data: await api.put(`/logs/${habitId}`, { date, status }) }; } catch (error) { return rejectWithValue(error.message); }
});
const logSlice = createSlice({
  name: "logs",
  initialState: { byHabit: {}, status: "idle", error: null },
  reducers: {},
  extraReducers(builder) {
    builder.addCase(fetchLogs.pending, (state) => { state.status = "loading"; })
      .addCase(fetchLogs.fulfilled, (state, { payload }) => { state.status = "succeeded"; state.byHabit[payload.habitId] = payload.data.logs || []; })
      .addCase(fetchLogs.rejected, (state, { payload }) => { state.status = "failed"; state.error = payload; })
      .addCase(toggleLog.fulfilled, (state, { payload }) => {
        const logs = state.byHabit[payload.habitId] || [];
        state.byHabit[payload.habitId] = payload.data.completed
          ? [{ date: payload.data.date, status: "complete" }, ...logs.filter((log) => log.date !== payload.data.date)]
          : logs.filter((log) => log.date !== payload.data.date);
      })
      .addCase(setLogStatus.fulfilled, (state, { payload }) => {
        const logs = state.byHabit[payload.habitId] || [];
        state.byHabit[payload.habitId] = [
          payload.data.log,
          ...logs.filter((log) => log.date !== payload.data.log.date)
        ];
      });
  }
});
export default logSlice.reducer;
