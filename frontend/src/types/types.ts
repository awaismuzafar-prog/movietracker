
export interface Genre {
    id: number;
    name: string;
  }

export interface Movies {
    id: number;
    title: string;
    poster_path: string;
    overview: string;
    original_title:string,
    backdrop_path:string,
    genres?: Genre[];
    genre_ids?: number[];
    vote_average?: number;
    vote_count?: number;
    release_date?: string;
    runtime?: number;
  }
  export interface releaseState {
    data: Movies[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }  


  export interface PopularState {
    data: Movies[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }

 export interface trendingState {
    data: Movies[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }

  export interface movieState {
    data: Movies | null;
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }

  export interface SearcheState {
    data: Movies[];
    loading: 'idle' | 'pending' | 'fulfilled' | 'rejected';
    error: string | null;
  }

  export interface RecommendationsState {
    data: Movies[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }

  export interface TopRatedState {
    data: Movies[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }

  export interface DiscoverState {
    data: Movies[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
    page: number;
    totalPages: number;
  }

  export interface CastMember {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
  }

  export interface VideoItem {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
  }

  export interface ReviewItem {
    id: string;
    author: string;
    content: string;
    created_at: string;
  }

  export interface DetailsState {
    cast: CastMember[];
    videos: VideoItem[];
    reviews: ReviewItem[];
    loading: "idle" | "pending" | "fulfilled" | "rejected";
    error: string | null;
  }