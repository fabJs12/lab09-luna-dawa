import MovieGallery from './components/MovieGallery';
import { Film } from 'lucide-react';

export default async function Home() {
  const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
  // SSR initial fetch
  const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=batman`, {
    cache: 'no-store' // We can use no-store for fresh results, or let Next.js cache it.
  });
  const data = await res.json();
  
  const initialMovies = data.Response === 'True' ? data.Search : [];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-12">
        {/* Header Section */}
        <header className="mb-10 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
                <Film className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                Cine<span className="text-blue-500">Verse</span>
              </h1>
            </div>
            <p className="text-slate-400 text-lg max-w-2xl">
              Explore thousands of movies, series, and shows in our modern and dynamic gallery.
            </p>
          </div>
        </header>

        {/* CSR Interactive Gallery Component */}
        <MovieGallery initialMovies={initialMovies} />
      </div>
    </main>
  );
}
