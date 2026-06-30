import { Anime } from "@/data/mock-data";
import { Play, Star } from "lucide-react";
import Link from "next/link";
import { Badge } from "../ui/badge";

interface AnimeCardProp {
  anime: Anime;
}

const AnimeCard = ({ anime }: AnimeCardProp) => {
  const statusVariant =
    anime.status === "Ongoing"
      ? "success"
      : anime.status === "Completed"
        ? "info"
        : "warning";

  return (
    <Link href={`/anime/${anime.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-zinc-900 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
        {/* Poster Image */}
        <div className="relative aspect-2/3 overflow-hidden">
          <img
            src={anime.poster}
            alt={anime.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-purple-600 rounded-full p-4 scale-0 group-hover:scale-100 transition-all duration-300">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-white font-medium">
              {anime.rating}
            </span>
          </div>

          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant={statusVariant}>{anime.status}</Badge>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-4">
          <h3 className="font-semibold text-white mb-2 line-clamp-1 group-hover:text-purple-400 transition-colors">
            {anime.title}
          </h3>

          <div className="flex items-center justify-between text-sm text-zinc-400 mb-2">
            <span>EP {anime.episodes}</span>
            <span>{anime.releaseYear}</span>
          </div>

          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1">
            {anime.genres.slice(0, 2).map((genre) => (
              <Badge key={genre} variant="default" size="sm">
                {genre}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AnimeCard;
