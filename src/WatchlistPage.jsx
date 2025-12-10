import React, { useContext } from 'react';
import { GlobalContext } from './context/GlobalContext';
import { Link } from 'react-router-dom';

const IMAGE_PATH = 'https://image.tmdb.org/t/p/w500';

const WatchlistPage = () => {
  const { watchlist, watched, removeMovieFromWatchlist, removeMovieFromWatched } = useContext(GlobalContext);

  return (
    <div className="container mx-auto px-4 py-8">
       <header className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-red-600">My Library</h1>
        <Link to="/" className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 transition">
          Back to Browse
        </Link>
      </header>

      {/* WATCHLIST SECTION */}
      <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">My Watchlist ({watchlist.length})</h2>
      {watchlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {watchlist.map((movie) => (
            <div key={movie.id} className="relative group bg-gray-900 rounded-lg overflow-hidden shadow-lg">
               <Link to={`/movie/${movie.id}`}>
                 <img src={`${IMAGE_PATH}${movie.poster_path}`} alt={movie.title} className="w-full h-auto opacity-80 group-hover:opacity-100 transition" />
               </Link>
               <button 
                 onClick={() => removeMovieFromWatchlist(movie.id)}
                 className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
               >
                 ✕
               </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 mb-12">No movies in your watchlist yet.</p>
      )}

      {/* WATCHED SECTION */}
      <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2 text-green-500">Watched Movies ({watched.length})</h2>
      {watched.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {watched.map((movie) => (
            <div key={movie.id} className="relative group bg-gray-900 rounded-lg overflow-hidden shadow-lg grayscale hover:grayscale-0 transition duration-500">
               <Link to={`/movie/${movie.id}`}>
                 <img src={`${IMAGE_PATH}${movie.poster_path}`} alt={movie.title} className="w-full h-auto" />
               </Link>
               <button 
                 onClick={() => removeMovieFromWatched(movie.id)}
                 className="absolute top-2 right-2 bg-gray-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
               >
                 ✕
               </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">You haven't watched any movies yet.</p>
      )}
    </div>
  );
};

export default WatchlistPage;