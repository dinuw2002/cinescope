import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// 1. Setup API Config
const API_KEY = import.meta.env.VITE_TMDB_API_KEY; 
const API_URL = 'https://api.themoviedb.org/3';
const IMAGE_PATH = 'https://image.tmdb.org/t/p/w500';

// 2. Define Categories (Genres)
const categories = [
  { id: 'all', name: 'Trending' },
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 27, name: 'Horror' },
  { id: 18, name: 'Drama' },
  { id: 878, name: 'Sci-Fi' },
];

function App() {
  const [movies, setMovies] = useState([]);
  const [searchKey, setSearchKey] = useState(""); 
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // Core Function to Fetch Movies based on Search OR Category
  const fetchMovies = async (searchTerm = "", categoryId = "all") => {
    setLoading(true);
    let url = '';
    let params = { api_key: API_KEY };

    try {
      if (searchTerm) {
        // CASE 1: Searching
        url = `${API_URL}/search/movie`;
        params.query = searchTerm;
      } else if (categoryId !== 'all') {
        // CASE 2: Filtering by Genre
        url = `${API_URL}/discover/movie`;
        params.with_genres = categoryId;
      } else {
        // CASE 3: Trending (Default)
        url = `${API_URL}/trending/movie/week`;
      }

      const { data } = await axios.get(url, { params });
      setMovies(data.results);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setLoading(false);
    }
  };

  // Handle Search Submit
  const handleSearch = (e) => {
    e.preventDefault();
    setSelectedCategory('all'); // Reset category filter
    fetchMovies(searchKey, 'all');
  };

  // Handle Category Click
  const handleCategoryClick = (id) => {
    setSearchKey(""); // Clear search bar
    setSelectedCategory(id);
    fetchMovies("", id);
  };

  // Initial Load
  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div className="flex items-center gap-6">
          <h1 
            className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 cursor-pointer tracking-tighter hover:scale-105 transition"
            onClick={() => window.location.reload()}
          >
            CineScope
          </h1>
          <Link 
            to="/watchlist" 
            className="bg-gray-800 hover:bg-gray-700 text-gray-200 px-4 py-2 rounded-lg font-semibold transition border border-gray-700"
          >
            My Library
          </Link>
        </div>
        
        <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto relative">
          <input 
            type="text" 
            placeholder="Search for movies..." 
            className="bg-gray-800 text-white pl-4 pr-10 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 w-full md:w-80 shadow-inner"
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
          />
          <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition shadow-lg">
            Search
          </button>
        </form>
      </header>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap gap-3 mb-12 justify-center md:justify-start">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 transform ${
              selectedCategory === cat.id 
                ? 'bg-red-600 text-white scale-105 shadow-red-500/50 shadow-lg' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white border border-gray-700'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* MOVIE GRID */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-2xl text-gray-500 animate-pulse font-light">Populating the cinema...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <Link 
              to={`/movie/${movie.id}`} 
              key={movie.id} 
              className="bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:scale-105 transition duration-300 relative group cursor-pointer block border border-gray-800"
            >
              
              {/* Poster Image */}
              {movie.poster_path ? (
                <img 
                  src={`${IMAGE_PATH}${movie.poster_path}`} 
                  alt={movie.title} 
                  className="w-full h-auto object-cover"
                />
              ) : (
                <div className="w-full h-[400px] bg-gray-800 flex flex-col items-center justify-center text-gray-500 gap-2">
                  <span className="text-4xl">🎬</span>
                  <span>No Poster</span>
                </div>
              )}
              
              {/* Overlay Info (Visible on Hover) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h2 className="text-lg font-bold text-white leading-tight mb-1 drop-shadow-md">{movie.title}</h2>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">{movie.release_date?.split('-')[0] || 'N/A'}</span>
                  <span className={`font-bold ${movie.vote_average >= 7 ? 'text-green-400' : 'text-yellow-400'}`}>
                    ★ {movie.vote_average?.toFixed(1)}
                  </span>
                </div>
              </div>

            </Link>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && movies.length === 0 && (
        <div className="text-center py-20">
          <h3 className="text-2xl font-bold text-gray-600 mb-2">No movies found</h3>
          <p className="text-gray-500">Try searching for something else!</p>
        </div>
      )}
    </div>
  );
}

export default App;