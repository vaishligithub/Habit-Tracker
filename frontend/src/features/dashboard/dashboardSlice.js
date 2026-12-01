import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api";

export const fetchDashboard = createAsyncThunk("dashboard/fetch", async (_, { rejectWithValue }) => {
  try { return await api.get("/dashboard"); } catch (error) { return rejectWithValue(error.message); }
});
const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: { stats: {}, weekly: [], recentLogs: [], status: "idle", error: null },
  reducers: {},
  extraReducers(builder) {
    builder.addCase(fetchDashboard.pending, (state) => { state.status = "loading"; })
      .addCase(fetchDashboard.fulfilled, (state, { payload }) => { Object.assign(state, payload, { status: "succeeded" }); })
      .addCase(fetchDashboard.rejected, (state, { payload }) => { state.status = "failed"; state.error = payload; });
  }
});
export default dashboardSlice.reducer;
