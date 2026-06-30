"use client";
import AnimeCard from "@/components/anime/anime-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockAnime, mockSchedule } from "@/data/mock-data";
import {
  Play,
  Plus,
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  TrendingUp,
} from "lucide-react";
import { useState, useRef } from "react";

const Home = () => {
  const featuredAnime = mockAnime[0];
  const recentlyUpdated = mockAnime.slice(0, 6);
  const trending = mockAnime.slice(2, 8);
  const topAnime = [...mockAnime]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-[600px] sm:h-[700px] overflow-hidden">
        {/* Background Banner */}
        <div className="absolute inset-0">
          <img
            src={featuredAnime.banner}
            alt={featuredAnime.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge data-variant="default">
                <TrendingUp className="w-3 h-3 mr-1" />
                #1 Trending
              </Badge>
              <Badge data-variant="default">{featuredAnime.status}</Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              {featuredAnime.title}
            </h1>

            <p className="text-lg text-zinc-300 mb-6 line-clamp-3">
              {featuredAnime.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-zinc-300">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{featuredAnime.rating}</span>
              </div>
              <span>•</span>
              <span>{featuredAnime.releaseYear}</span>
              <span>•</span>
              <span>{featuredAnime.episodes} Episodes</span>
              <span>•</span>
              <div className="flex gap-2">
                {featuredAnime.genres.map((genre) => (
                  <Badge key={genre}>{genre}</Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button data-variant="primary" size="lg">
                Watch Now
              </Button>
              <Button variant="outline" size="lg">
                Add to List
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Updated */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Recently Updated</h2>
          <a
            href="/anime"
            className="text-purple-400 hover:text-purple-300 text-sm font-medium"
          >
            View All →
          </a>
        </div>
        <AnimeSlider animes={recentlyUpdated} />
      </section>

      {/* Trending Anime */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-purple-500" />
            Trending Now
          </h2>
          <a
            href="/anime"
            className="text-purple-400 hover:text-purple-300 text-sm font-medium"
          >
            View All →
          </a>
        </div>
        <AnimeSlider animes={trending} />
      </section>

      {/* Today's Schedule */}
      <section
        id="schedule"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-cyan-500" />
            Today's Schedule
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockSchedule.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-purple-500 transition-all hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex gap-4 p-4">
                <img
                  src={item.poster}
                  alt={item.title}
                  className="w-20 h-28 object-cover rounded-lg"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-white mb-1 line-clamp-2">
                      {item.title}
                    </h3>
                    <Badge data-variant="default">{item.episode}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-400 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Anime */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            Top Anime of the Week
          </h2>
          <a
            href="/anime?sort=rating"
            className="text-purple-400 hover:text-purple-300 text-sm font-medium"
          >
            View All →
          </a>
        </div>
        <AnimeSlider animes={topAnime} />
      </section>
    </div>
  );
};

const AnimeSlider = ({ animes }: { animes: typeof mockAnime }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      const newScrollLeft =
        scrollRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: "smooth" });

      setTimeout(() => {
        if (scrollRef.current) {
          setCanScrollLeft(scrollRef.current.scrollLeft > 0);
          setCanScrollRight(
            scrollRef.current.scrollLeft <
              scrollRef.current.scrollWidth -
                scrollRef.current.clientWidth -
                10,
          );
        }
      }, 300);
    }
  };

  return (
    <div className="relative group">
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/80 hover:bg-black rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {animes.map((anime) => (
          <div key={anime.id} className="shrink-0 w-[200px] sm:w-[220px]">
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>

      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/80 hover:bg-black rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Home;
