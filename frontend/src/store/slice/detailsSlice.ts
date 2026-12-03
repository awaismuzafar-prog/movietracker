import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  CastMember,
  DetailsState,
  ReviewItem,
  VideoItem,
} from "../../types/types";
import AxiosInstance from "../../config/AxiosInstance";

const initialState: DetailsState = {
  cast: [],
  videos: [],
  reviews: [],
  loading: "idle",
  error: null,
};

export const movieCredits = createAsyncThunk(
  "/MovieCredits",
  async ({ movieId }: { movieId: string }) => {
    const apiKey = process.env.REACT_APP_API_KEY;
    const res = await AxiosInstance.get(
      `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${apiKey}`
    );
    return res.data.cast as CastMember[];
  }
);

export const movieVideos = createAsyncThunk(
  "/MovieVideos",
  async ({ movieId }: { movieId: string }) => {
    const apiKey = process.env.REACT_APP_API_KEY;
    const res = await AxiosInstance.get(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${apiKey}`
    );
    return res.data.results as VideoItem[];
  }
);

export const movieReviews = createAsyncThunk(
  "/MovieReviews",
  async ({ movieId }: { movieId: string }) => {
    const apiKey = process.env.REACT_APP_API_KEY;
    const res = await AxiosInstance.get(
      `https://api.themoviedb.org/3/movie/${movieId}/reviews?api_key=${apiKey}`
    );
    return res.data.results as ReviewItem[];
  }
);

export const detailsSlice = createSlice({
  name: "Details",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(movieCredits.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(movieCredits.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        state.cast = action.payload;
      })
      .addCase(movieCredits.rejected, (state, action) => {
        state.loading = "rejected";
        state.error = action.error.message || "Something went wrong";
      })
      .addCase(movieVideos.fulfilled, (state, action) => {
        state.videos = action.payload;
      })
      .addCase(movieReviews.fulfilled, (state, action) => {
        state.reviews = action.payload;
      });
  },
});

export default detailsSlice.reducer;
