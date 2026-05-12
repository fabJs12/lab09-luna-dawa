import Image from 'next/image';
import { Movie } from '../types/omdb';

interface MovieCardProps {
  movie: Movie;
  onClick: (id: string) => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const isPosterValid = movie.Poster && movie.Poster !== 'N/A';

  return (
    <div 
      onClick={() => onClick(movie.imdbID)}
      className="group relative flex flex-col cursor-pointer overflow-hidden rounded-xl bg-slate-800 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
        {isPosterValid ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-500">
            <span className="text-sm">No Image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
      </div>
      
      <div className="absolute bottom-0 w-full p-4 transform translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
        <h3 className="text-lg font-bold text-white line-clamp-1">{movie.Title}</h3>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm font-medium text-blue-400">{movie.Year}</span>
          <span className="rounded bg-blue-600/20 px-2 py-0.5 text-xs font-semibold text-blue-300 uppercase tracking-wider backdrop-blur-sm">
            {movie.Type}
          </span>
        </div>
      </div>
    </div>
  );
}
