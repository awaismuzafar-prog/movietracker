import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { ReleasData } from "../../store/slice/releaseSlice";
import { Movies } from "../../types/types";
import MovieCard from "../moviecard/MovieCard";
export default function ReleaseMovie() {
  const dispatch = useAppDispatch();
  const release: Movies[] = useAppSelector((state) => state.release.data);
  useEffect(() => {
    dispatch(ReleasData());
  }, [dispatch]);
  // slider
  return (
    <div className="w-[86%] xx:ml-5 sm:ml-0 md:ml-16 ">
      <Swiper
        slidesPerView={3}
        spaceBetween={20}
        breakpoints={{
          370: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 80,
          },
          992: {
            slidesPerView: 5,
            spaceBetween: 14,
          },
          1200: {
            slidesPerView: 7,
            spaceBetween: 14,
          },
        }}
      >
        {release.map((movie) => (
          <SwiperSlide key={movie.id}>
            <MovieCard movie={movie} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
