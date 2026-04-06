import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './component/SearchBar';
import MovieCard from './component/MovieCard';
import { Link } from 'react-router-dom';

const API_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const VITE_API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchTrending = async () => {
    setLoading(true);
    setSearchQuery(""); 
    try {
      const { data } = await axios.get(`${API_URL}/trending/movie/day`, {
        params: { api_key: API_KEY }
      });
      setMovies(data.results);
    } catch (error) {
      console.error("Error fetching trending movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrending();
  }, []);

  const handleSearch = async (query, isAi) => {
    if (!query.trim()) return;
    setLoading(true);
    setSearchQuery(query);
    setMovies([]);

    try {
      if (isAi) {
        const aiResponse = await axios.post(`${VITE_API_URL}/api/mood-search`, { mood: query });
        const titles = aiResponse.data.titles;

        const movieResults = await Promise.all(
          titles.map(async (movieTitle) => {
            const res = await axios.get(`${API_URL}/search/movie`, {
              params: { api_key: API_KEY, query: movieTitle }
            });
            return res.data.results[0];
          })
        );
        setMovies(movieResults.filter(m => m !== undefined));
      } else {
        const res = await axios.get(`${API_URL}/search/movie`, {
          params: { api_key: API_KEY, query: query }
        });
        setMovies(res.data.results);
      }
    } catch (error) {
      console.error("Search failed:", error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen text-white pb-20 selection:bg-purple-500 selection:text-white">
      
      
<header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10 py-4 px-4 md:px-8">
  <div className="container mx-auto">
    {/* DESKTOP VIEW */}
    <div className="hidden md:grid grid-cols-3 items-center">
      
      {/* 1. LOGO (Left Column) */}
      <div className="flex items-center gap-2 cursor-pointer justify-start" onClick={fetchTrending}>
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"></div>
        <h1 className="text-xl font-black tracking-tighter">CINESCOPE</h1>
      </div>

      {/* 2. SEARCH BAR (Center Column) */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </div>

      {/* 3. WATCHLIST (Right Column) */}
      <div className="flex justify-end">
        <Link to="/watchlist" className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all">
          <span>📂</span>
          <span>My Watchlist</span>
        </Link>
      </div>
    </div>

    {/* MOBILE VIEW */}
    <div className="md:hidden flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2" onClick={fetchTrending}>
          <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg"></div>
          <h1 className="text-lg font-black tracking-tighter">CINESCOPE</h1>
        </div>
        <Link to="/watchlist" className="p-2 bg-slate-800 rounded-lg">📂</Link>
      </div>
      <SearchBar onSearch={handleSearch} isLoading={loading} />
    </div>
  </div>
</header>

      <main className="container mx-auto px-6 mt-10">
        
       
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-purple-400 text-sm font-bold uppercase tracking-widest mb-1">Explore</p>
            <h2 className="text-3xl font-bold">
              {loading ? "Searching..." : searchQuery ? `Results for "${searchQuery}"` : "Trending Today"}
            </h2>
          </div>

          
          {searchQuery && !loading && (
            <button 
              onClick={fetchTrending}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              <span>Back</span>
            </button>
          )}
        </div>

       
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="relative w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-purple-500/20"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 animate-spin"></div>
            </div>
            <p className="text-xl font-medium text-purple-300 animate-pulse tracking-wide">
              Analyzing the vibes...
            </p>
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="bg-slate-800/50 p-8 rounded-3xl border border-white/5">
              <div className="text-7xl mb-6">🏜️</div>
              <h3 className="text-2xl font-bold mb-3">No movies found</h3>
              <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                Even our AI couldn't find a match for that specific mood. Try broader terms or check the trends.
              </p>
              <button 
                onClick={fetchTrending}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-10 py-3.5 rounded-2xl font-bold transition-all shadow-lg shadow-purple-500/20 active:scale-95"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;