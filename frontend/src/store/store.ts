import { configureStore } from "@reduxjs/toolkit";
import popularReducer from "./slice/popularSlice";
import searchReducer from "./slice/searchslice";
import trendingReducer from "./slice/trendingslice";
import movieReducer from "./slice/movieslice";
import releasReducer from "./slice/releaseSlice";
import recommendationsReducer from "./slice/recommendationsSlice";
import topRatedReducer from "./slice/topRatedSlice";
import discoverReducer from "./slice/discoverSlice";
import detailsReducer from "./slice/detailsSlice";
export const store = configureStore({
  reducer: {
    popular: popularReducer,
    trending: trendingReducer,
    release: releasReducer,
    movie: movieReducer,
    search: searchReducer,
    recommendations: recommendationsReducer,
    topRated: topRatedReducer,
    discover: discoverReducer,
    details: detailsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
