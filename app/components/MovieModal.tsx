import { useEffect, useState } from 'react';
import { MovieDetails } from '../types/omdb';
import { X, Star, Clock, Calendar, Film, Globe } from 'lucide-react';

interface MovieModalProps {
  imdbID: string;
  onClose: () => void;
}

export default function MovieModal({ imdbID, onClose }: MovieModalProps) {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`);
        const data = await res.json();
        
        if (data.Response === 'True') {
          setDetails(data);
        } else {
          setError(data.Error || 'Failed to fetch details');
        }
      } catch (err) {
        setError('An error occurred while fetching details');
      } finally {
        setLoading(false);
      }
    };

    if (imdbID) {
      fetchDetails();
    }
  }, [imdbID]);

  // Prevent background scrolling
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-white/10 animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-800/80 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white backdrop-blur-md"
        >
          <X size={20} />
        </button>

        {loading ? (
          <div className="flex h-96 flex-col items-center justify-center space-y-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
            <p className="text-slate-400">Loading details...</p>
          </div>
        ) : error ? (
          <div className="flex h-96 items-center justify-center">
            <p className="text-red-400">{error}</p>
          </div>
        ) : details ? (
          <div className="flex flex-col md:flex-row max-h-[85vh] overflow-y-auto custom-scrollbar">
            {/* Poster Section */}
            <div className="w-full md:w-2/5 shrink-0 bg-slate-950">
              {details.Poster && details.Poster !== 'N/A' ? (
                <img 
                  src={details.Poster} 
                  alt={details.Title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-64 md:h-full w-full items-center justify-center text-slate-600">
                  <Film size={48} />
                </div>
              )}
            </div>
            
            {/* Content Section */}
            <div className="flex-1 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">
                  {details.Type.toUpperCase()}
                </span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300 border border-slate-700">
                  {details.Rated}
                </span>
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-4 leading-tight">{details.Title}</h2>
              
              <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-6">
                <div className="flex items-center gap-1.5">
                  <Star className="text-yellow-500" size={16} fill="currentColor" />
                  <span className="font-semibold text-slate-200">{details.imdbRating}</span>
                  <span>({details.imdbVotes})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={16} />
                  <span>{details.Runtime}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={16} />
                  <span>{details.Year}</span>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Plot</h4>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                    {details.Plot}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Genre</h4>
                    <p className="text-slate-200">{details.Genre}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Director</h4>
                    <p className="text-slate-200">{details.Director}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Actors</h4>
                    <p className="text-slate-200">{details.Actors}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Language</h4>
                    <div className="flex items-center gap-1.5 text-slate-200">
                      <Globe size={14} className="text-slate-400" />
                      <span>{details.Language}</span>
                    </div>
                  </div>
                </div>

                {details.Awards && details.Awards !== 'N/A' && (
                  <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4">
                    <p className="text-sm text-amber-200/90 flex items-start gap-2">
                      <Star className="text-amber-500 shrink-0 mt-0.5" size={16} />
                      {details.Awards}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
