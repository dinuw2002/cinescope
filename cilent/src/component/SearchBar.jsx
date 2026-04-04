import React, { useState } from 'react';
import { Search, Sparkles, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState("");
  const [isAi, setIsAiMode] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query, isAi);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 mt-8">
      <form onSubmit={handleSubmit} className="relative group">
        {/* Main Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isAi ? "Describe a mood... (e.g., 'A rainy night in a neon city')" : "Search movie titles..."}
          className={`w-full p-4 pl-12 pr-32 rounded-2xl bg-gray-800 text-white border-2 transition-all duration-300 outline-none
            ${isAi
              ? 'border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)] focus:border-purple-400' 
              : 'border-gray-700 focus:border-blue-500'}`}
        />

        {/* Left Icon (Dynamic) */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          {isLoading ? (
            <Loader2 className="animate-spin text-purple-400" size={20} />
          ) : isAi ? (
            <Sparkles className="text-purple-400" size={20} />
          ) : (
            <Search className="text-gray-400" size={20} />
          )}
        </div>

        {/* Right Toggle Button */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
           <button
            type="button"
            onClick={() => setIsAiMode(!isAi)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-tighter transition-colors
              ${isAi ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}
          >
            {isAi ? "AI Mood" : "Standard"}
          </button>
          
          <button 
            type="submit"
            className="bg-white text-black px-4 py-1.5 rounded-xl text-sm font-bold hover:bg-gray-200 transition"
          >
            Go
          </button>
        </div>
      </form>

      {/* Helper Text */}
      {isAi && (
        <p className="text-center text-gray-500 text-xs mt-3 italic animate-pulse">
          "I want a mind-bending thriller with a twist ending"
        </p>
      )}
    </div>
  );
};

export default SearchBar;