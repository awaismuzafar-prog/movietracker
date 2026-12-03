import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Movies, RecommendationsState } from "../../types/types";
import AxiosInstance from "../../config/AxiosInstance";

const initialState: RecommendationsState = {
  data: [],
  loading: "idle",
  error: null,
};

export const recommendationsData = createAsyncThunk(
  "/Recommendations",
  async ({ movieId }: { movieId: string }) => {
    try {
      const apiKey = process.env.REACT_APP_API_KEY;
      const url = `https://api.themoviedb.org/3/movie/${movieId}/recommendations`;
      const res = await AxiosInstance.get(`${url}?api_key=${apiKey}`);
      const result: Movies[] = res.data.results;
      return result;
    } catch (error) {
      throw error;
    }
  }
);

export const recommendationsSlice = createSlice({
  name: "Recommendations",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(recommendationsData.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(recommendationsData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.data = action.payload;
      })
      .addCase(recommendationsData.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default recommendationsSlice.reducer;
