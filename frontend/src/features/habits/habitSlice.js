import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api";

export const fetchHabits = createAsyncThunk("habits/fetch", async (_, { rejectWithValue }) => {
  try { return await api.get("/habits"); } catch (error) { return rejectWithValue(error.message); }
});
export const createHabit = createAsyncThunk("habits/create", async (habit, { rejectWithValue }) => {
  try { return await api.post("/habits", habit); } catch (error) { return rejectWithValue(error.message); }
});
export const deleteHabit = createAsyncThunk("habits/delete", async (id, { rejectWithValue }) => {
  try { await api.delete(`/habits/${id}`); return id; } catch (error) { return rejectWithValue(error.message); }
});
export const inviteHabit = createAsyncThunk("habits/invite", async (id, { rejectWithValue }) => {
  try { return await api.post(`/habits/${id}/invite`); } catch (error) { return rejectWithValue(error.message); }
});

const habitSlice = createSlice({
  name: "habits",
  initialState: { items: [], status: "idle", error: null },
  reducers: { setHabits(state, { payload }) { state.items = payload; } },
  extraReducers(builder) {
    builder.addCase(fetchHabits.pending, (state) => { state.status = "loading"; })
      .addCase(fetchHabits.fulfilled, (state, { payload }) => { state.status = "succeeded"; state.items = payload.habits || []; })
      .addCase(fetchHabits.rejected, (state, { payload }) => { state.status = "failed"; state.error = payload; })
      .addCase(createHabit.fulfilled, (state, { payload }) => { state.items.unshift({ ...payload.habit, completions: [] }); })
      .addCase(deleteHabit.fulfilled, (state, { payload }) => { state.items = state.items.filter((item) => item.id !== payload); });
  }
});
export const { setHabits } = habitSlice.actions;
export default habitSlice.reducer;
