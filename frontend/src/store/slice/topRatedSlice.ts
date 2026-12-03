import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Movies, TopRatedState } from "../../types/types";
import AxiosInstance from "../../config/AxiosInstance";

const initialState: TopRatedState = {
  data: [],
  loading: "idle",
  error: null,
};

const apiKey = process.env.REACT_APP_API_KEY;
const topRatedUrl = `https://api.themoviedb.org/3/movie/top_rated`;

export const topRatedData = createAsyncThunk("topRated", async () => {
  try {
    const res = await AxiosInstance.get(`${topRatedUrl}?api_key=${apiKey}`);
    const result: Movies[] = res.data.results;
    return result;
  } catch (err) {
    throw err;
  }
});

export const topRatedSlice = createSlice({
  name: "topRated",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(topRatedData.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(topRatedData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.data = action.payload;
      })
      .addCase(topRatedData.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default topRatedSlice.reducer;
