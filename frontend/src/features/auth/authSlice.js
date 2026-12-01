import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api";

const saved = (() => {
  try { return JSON.parse(localStorage.getItem("habitsync-session") || "null"); } catch { return null; }
})();

export const signIn = createAsyncThunk("auth/signIn", async ({ mode, ...form }, { rejectWithValue }) => {
  try { return await api.post(`/auth/${mode}`, form); } catch (error) { return rejectWithValue(error.message); }
});
export const loadProfile = createAsyncThunk("auth/profile", async (_, { rejectWithValue }) => {
  try { return await api.get("/auth/me"); } catch (error) { return rejectWithValue(error.message); }
});
export const updateProfile = createAsyncThunk("auth/updateProfile", async (form, { rejectWithValue }) => {
  try { return await api.patch("/auth/profile", form); } catch (error) { return rejectWithValue(error.message); }
});

const authSlice = createSlice({
  name: "auth",
  initialState: { token: saved?.token || null, user: saved?.user || null, status: "idle", error: null },
  reducers: { signOut(state) { state.token = null; state.user = null; localStorage.removeItem("habitsync-session"); } },
  extraReducers(builder) {
    builder.addCase(signIn.pending, (state) => { state.status = "loading"; state.error = null; })
      .addCase(signIn.fulfilled, (state, { payload }) => {
        state.status = "succeeded"; state.token = payload.token; state.user = payload.user;
        localStorage.setItem("habitsync-session", JSON.stringify({ token: state.token, user: state.user }));
      })
      .addCase(signIn.rejected, (state, { payload }) => { state.status = "failed"; state.error = payload; })
      .addCase(loadProfile.fulfilled, (state, { payload }) => { state.user = payload.user; })
      .addCase(updateProfile.fulfilled, (state, { payload }) => {
        state.user = payload.user; localStorage.setItem("habitsync-session", JSON.stringify({ token: state.token, user: state.user }));
      });
  }
});
export const { signOut } = authSlice.actions;
export default authSlice.reducer;
