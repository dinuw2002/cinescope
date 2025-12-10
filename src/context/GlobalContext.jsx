import React, { createContext, useReducer, useEffect } from "react";

// 1. Initial State (Try to load from LocalStorage first)
const initialState = {
  watchlist: localStorage.getItem("watchlist") 
    ? JSON.parse(localStorage.getItem("watchlist")) 
    : [],
  watched: localStorage.getItem("watched") 
    ? JSON.parse(localStorage.getItem("watched")) 
    : [],
};

// 2. Create Context
export const GlobalContext = createContext(initialState);

// 3. Reducer (The Logic)
const AppReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_WATCHLIST":
      return {
        ...state,
        watchlist: [action.payload, ...state.watchlist],
      };
    case "REMOVE_FROM_WATCHLIST":
      return {
        ...state,
        watchlist: state.watchlist.filter((movie) => movie.id !== action.payload),
      };
    case "ADD_TO_WATCHED":
      return {
        ...state,
        watchlist: state.watchlist.filter((movie) => movie.id !== action.payload.id), // Remove from watchlist if watched
        watched: [action.payload, ...state.watched],
      };
    case "REMOVE_FROM_WATCHED":
      return {
        ...state,
        watched: state.watched.filter((movie) => movie.id !== action.payload),
      };
    default:
      return state;
  }
};

// 4. Provider Component
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(state.watchlist));
    localStorage.setItem("watched", JSON.stringify(state.watched));
  }, [state]);

  // Actions
  const addMovieToWatchlist = (movie) => {
    dispatch({ type: "ADD_TO_WATCHLIST", payload: movie });
  };

  const removeMovieFromWatchlist = (id) => {
    dispatch({ type: "REMOVE_FROM_WATCHLIST", payload: id });
  };

  const addMovieToWatched = (movie) => {
    dispatch({ type: "ADD_TO_WATCHED", payload: movie });
  };

  const removeMovieFromWatched = (id) => {
    dispatch({ type: "REMOVE_FROM_WATCHED", payload: id });
  };

  return (
    <GlobalContext.Provider
      value={{
        watchlist: state.watchlist,
        watched: state.watched,
        addMovieToWatchlist,
        removeMovieFromWatchlist,
        addMovieToWatched,
        removeMovieFromWatched,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};