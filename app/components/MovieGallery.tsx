'use client';

import { useState, useEffect } from 'react';
import { Search, Film } from 'lucide-react';
import { Movie } from '../types/omdb';
import MovieCard from './MovieCard';
import MovieModal from './MovieModal';

interface MovieGalleryProps {
  initialMovies: Movie[];
}

export default function MovieGallery({ initialMovies }: MovieGalleryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);

  useEffect(() => {
    // If search term is empty, we don't necessarily want to revert to initial movies 
    // unless we want that UX. Let's revert to initial when empty.
    if (searchTerm.trim().length === 0) {
      setMovies(initialMovies);
      setError('');
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError('');
      try {
        const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`);
        const data = await res.json();
        
        if (data.Response === 'True') {
          setMovies(data.Search || []);
        } else {
          setMovies([]);
          // OMDb returns "Too many results." or "Movie not found!"
          if (data.Error !== 'Too many results.') {
            setError(data.Error || 'No movies found.');
          }
        }
      } catch (err) {
        setError('An error occurred while fetching data.');
      } finally {
        setLoading(false);
      }
    };

    // Debounce the search
    const delayDebounceFn = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, initialMovies]);

  return (
    <div className="w-full">
      {/* Search Header */}
      <div className="sticky top-0 z-30 -mx-4 px-4 py-4 sm:-mx-8 sm:px-8 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 shadow-sm">
        <div className="max-w-3xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-inner text-lg"
            placeholder="Search for movies, series, episodes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {loading && (
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-blue-500" />
            </div>
          )}
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-8">
        {error && !loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Film size={48} className="mb-4 opacity-20" />
            <p className="text-lg">{error}</p>
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard 
                key={movie.imdbID} 
                movie={movie} 
                onClick={setSelectedMovieId} 
              />
            ))}
          </div>
        ) : !loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Film size={48} className="mb-4 opacity-20" />
            <p className="text-lg">No results found.</p>
          </div>
        ) : null}
      </div>

      {/* Modal Overlay */}
      {selectedMovieId && (
        <MovieModal 
          imdbID={selectedMovieId} 
          onClose={() => setSelectedMovieId(null)} 
        />
      )}
    </div>
  );
}
