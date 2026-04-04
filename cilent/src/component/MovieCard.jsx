import React from 'react';
import { Link } from 'react-router-dom';
import { Star, PlayCircle } from 'lucide-react';

const IMAGE_PATH = "https://image.tmdb.org/t/p/w500";
const NO_IMAGE = "https://via.placeholder.com/500x750?text=No+Poster+Available";

const MovieCard = ({ movie }) => {
  return (
    <Link 
      to={`/movie/${movie.id}`} 
      className="group relative bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 shadow-lg block"
    >
      {/* Poster Image */}
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img
          src={movie.poster_path ? `${IMAGE_PATH}${movie.poster_path}` : NO_IMAGE}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:opacity-50 transition-opacity"
        />
      </div>

      {/* Rating Badge (Top Right) */}
      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10">
        <Star className="text-yellow-400 fill-yellow-400" size={14} />
        <span className="text-xs font-bold text-white">
          {movie.vote_average?.toFixed(1) || "N/A"}
        </span>
      </div>

      {/* Hover Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black via-black/40 to-transparent">
        <PlayCircle className="text-white mb-2 self-center" size={40} />
        <h3 className="text-white font-bold text-lg leading-tight truncate">
          {movie.title}
        </h3>
        <p className="text-gray-300 text-xs mt-1">
          {movie.release_date ? movie.release_date.split('-')[0] : "Coming Soon"}
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;