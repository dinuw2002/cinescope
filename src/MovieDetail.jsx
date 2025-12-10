import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { GlobalContext } from './context/GlobalContext';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_URL = 'https://api.themoviedb.org/3';
const IMAGE_PATH = 'https://image.tmdb.org/t/p/original'; // High Res for background

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

  // Get actions and state from our Global Context
  const { 
    addMovieToWatchlist, 
    addMovieToWatched, 
    watchlist, 
    watched 
  } = useContext(GlobalContext);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // Fetch Movie Details AND Videos in one request
        const { data } = await axios.get(`${API_URL}/movie/${id}`, {
          params: {
            api_key: API_KEY,
            append_to_response: 'videos',
          },
        });

        setMovie(data);

        // Find the first video that is a "Trailer" and hosted on "YouTube"
        const trailer = data.videos.results.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer"
        );
        if (trailer) setTrailerKey(trailer.key);

      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    fetchMovie();
  }, [id]);

  // Loading State
  if (!movie) return <div className="text-white text-center mt-20 text-2xl animate-pulse">Loading details...</div>;

  // Check if movie is already in lists to update button state
  let storedMovieInWatchlist = watchlist.find((o) => o.id === Number(id));
  let storedMovieInWatched = watched.find((o) => o.id === Number(id));

  // Disable "Watchlist" if it's already there OR if we have already watched it
  const watchlistDisabled = storedMovieInWatchlist ? true : storedMovieInWatched ? true : false;
  
  // Disable "Watched" if we have already watched it
  const watchedDisabled = storedMovieInWatched ? true : false;

  return (
    <div 
      className="min-h-screen bg-cover bg-center text-white relative flex items-center"
      style={{
        backgroundImage: `url(${IMAGE_PATH}${movie.backdrop_path})`,
      }}
    >
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black bg-opacity-80"></div>

      <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-10 py-10">
        
        {/* LEFT COLUMN: Info */}
        <div>
            <Link to="/" className="bg-gray-800 text-gray-300 hover:text-white px-4 py-2 rounded inline-flex items-center mb-6 transition">
                &larr; Back to Browse
            </Link>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{movie.title}</h1>
            
            <div className="flex items-center gap-4 mb-6 text-sm">
                {movie.release_date && (
                    <span className="bg-red-600 px-3 py-1 rounded font-bold">
                        {movie.release_date.split('-')[0]}
                    </span>
                )}
                <span className="border border-gray-500 px-3 py-1 rounded">
                    {movie.runtime} min
                </span>
                <span className="text-yellow-400 font-bold text-lg">
                    ★ {movie.vote_average?.toFixed(1)}
                </span>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {movie.overview}
            </p>

            {/* ACTION BUTTONS (Context) */}
            <div className="flex flex-wrap gap-4 mb-8">
                <button 
                    onClick={() => addMovieToWatchlist(movie)}
                    disabled={watchlistDisabled}
                    className={`px-6 py-3 rounded font-bold uppercase tracking-wide transition shadow-lg ${
                        watchlistDisabled 
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                        : 'bg-green-600 hover:bg-green-700 text-white hover:scale-105'
                    }`}
                >
                    {storedMovieInWatchlist ? "In Watchlist" : "Add to Watchlist"}
                </button>

                <button 
                    onClick={() => addMovieToWatched(movie)}
                    disabled={watchedDisabled}
                    className={`px-6 py-3 rounded font-bold uppercase tracking-wide transition shadow-lg ${
                        watchedDisabled 
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105'
                    }`}
                >
                    {storedMovieInWatched ? "Already Watched" : "Mark as Watched"}
                </button>
            </div>

            {/* GENRES */}
            <div className="flex gap-3 flex-wrap">
                {movie.genres?.map(g => (
                    <span key={g.id} className="text-xs font-semibold bg-gray-800 border border-gray-700 px-3 py-1 rounded-full text-gray-300">
                        {g.name}
                    </span>
                ))}
            </div>
        </div>

        {/* RIGHT COLUMN: Trailer */}
        <div className="flex justify-center items-center">
            {trailerKey ? (
                <div className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-gray-700 bg-black">
                    <iframe 
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${trailerKey}`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            ) : (
                <div className="w-full aspect-video bg-gray-900 rounded-xl flex items-center justify-center text-gray-500 border border-gray-800">
                    <div className="text-center">
                        <span className="text-4xl block mb-2">🎬</span>
                        No Trailer Available
                    </div>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};

export default MovieDetail;