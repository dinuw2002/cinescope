import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalContext';
import { Link } from 'react-router-dom';


const IMAGE_PATH = 'https://image.tmdb.org/t/p/w500';

const WatchlistPage = () => {
  const { watchlist, watched, removeMovieFromWatchlist, removeMovieFromWatched } = useContext(GlobalContext);

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
      <div className="container mx-auto px-6 py-10">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 border-b border-white/10 pb-8">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              My Library
            </h1>
            <p className="text-slate-400 mt-2">Manage your collection and history</p>
          </div>
          <Link to="/" className="group flex items-center gap-2 bg-slate-800 px-6 py-3 rounded-xl hover:bg-slate-700 transition-all border border-white/5">
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Browse
          </Link>
        </header>

        {/* WATCHLIST SECTION */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl font-bold">Watchlist</h2>
            <span className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm font-bold border border-red-500/20">
              {watchlist.length}
            </span>
          </div>

          {watchlist.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {watchlist.map((movie) => (
                <div key={movie.id} className="relative group bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-white/5 transform hover:scale-105 transition-all duration-300">
                  <Link to={`/movie/${movie.id}`}>
                    <img src={`${IMAGE_PATH}${movie.poster_path}`} alt={movie.title} className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition" />
                    {/* Title Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                       <p className="text-xs font-bold truncate">{movie.title}</p>
                    </div>
                  </Link>
                  <button 
                    onClick={() => removeMovieFromWatchlist(movie.id)}
                    className="absolute top-3 right-3 bg-red-600 text-white p-2.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:scale-110 transition-all active:scale-90"
                    title="Remove from Watchlist"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-800/50 border border-dashed border-white/10 rounded-3xl p-12 text-center">
               <p className="text-slate-500 text-lg">Your watchlist is empty. Go find some vibes! 🍿</p>
            </div>
          )}
        </section>

        {/* WATCHED SECTION */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl font-bold text-green-500">Watched History</h2>
            <span className="bg-green-600/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold border border-green-500/20">
              {watched.length}
            </span>
          </div>

          {watched.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {watched.map((movie) => (
                <div key={movie.id} className="relative group bg-slate-800 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-white/5 transform hover:scale-105">
                  <Link to={`/movie/${movie.id}`}>
                    <img src={`${IMAGE_PATH}${movie.poster_path}`} alt={movie.title} className="w-full h-auto object-cover" />
                  </Link>
                  <button 
                    onClick={() => removeMovieFromWatched(movie.id)}
                    className="absolute top-3 right-3 bg-slate-700/80 backdrop-blur-md text-white p-2.5 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all"
                    title="Remove from History"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-800/50 border border-dashed border-white/10 rounded-3xl p-12 text-center">
               <p className="text-slate-500 text-lg">You haven't marked anything as watched yet. ✔️</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default WatchlistPage;