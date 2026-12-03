import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { DiscoverState, Movies } from "../../types/types";
import AxiosInstance from "../../config/AxiosInstance";

const initialState: DiscoverState = {
  data: [],
  loading: "idle",
  error: null,
  page: 1,
  totalPages: 1,
};

export interface DiscoverParams {
  page?: number;
  genres?: string;
  sortBy?: string;
  year?: string;
}

export const discoverData = createAsyncThunk(
  "discover",
  async (params: DiscoverParams) => {
    const apiKey = process.env.REACT_APP_API_KEY;
    const query = new URLSearchParams();
    if (params.genres) query.set("with_genres", params.genres);
    if (params.sortBy) query.set("sort_by", params.sortBy);
    if (params.year) query.set("primary_release_year", params.year);
    query.set("page", String(params.page || 1));
    query.set("api_key", apiKey || "");
    const res = await AxiosInstance.get(
      `https://api.themoviedb.org/3/discover/movie?${query.toString()}`
    );
    return {
      results: res.data.results as Movies[],
      page: res.data.page as number,
      totalPages: res.data.total_pages as number,
    };
  }
);

export const discoverSlice = createSlice({
  name: "discover",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(discoverData.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(discoverData.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        // Page 1 replaces the list, later pages append (Load more).
        state.data =
          action.meta.arg.page && action.meta.arg.page > 1
            ? [...state.data, ...action.payload.results]
            : action.payload.results;
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(discoverData.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export default discoverSlice.reducer;
