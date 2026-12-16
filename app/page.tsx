"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { trendingMovies, classicMovies, asianMovies, indieMovies, type Movie } from "@/lib/data";

const sections: { title: string; movies: Movie[] }[] = [
  { title: "Trending Now", movies: trendingMovies },
  { title: "Classic Masterpieces", movies: classicMovies },
  { title: "Asian Cinema", movies: asianMovies },
  { title: "Indie & A24 Films", movies: indieMovies },
];

function MovieGrid({ title, movies }: { title: string; movies: Movie[] }) {
  return (
    <section className="mb-12" aria-labelledby={title.replace(/\s+/g, "-").toLowerCase()}>
      <div className="mb-4 flex items-center justify-between border-b border-[#24272d] pb-2">
        <h2 id={title.replace(/\s+/g, "-").toLowerCase()} className="text-lg font-bold tracking-wide text-white md:text-2xl">{title}</h2>
        <Link href="/lists" className="text-xs font-bold uppercase tracking-widest text-[#00e054] hover:text-white">Lihat daftar</Link>
      </div>
      <div className="grid grid-flow-col grid-rows-2 gap-3 overflow-x-auto pb-4 snap-x md:grid-flow-row md:grid-cols-5 md:grid-rows-1 md:gap-5">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movie/${movie.id}`} className="group flex w-[130px] shrink-0 snap-start flex-col md:w-auto">
            <div className="relative flex aspect-[2/3] items-center justify-center overflow-hidden rounded-md border-2 border-[#24272d] bg-[#1b1e23] transition-colors group-hover:border-[#00e054]">
              <img src={movie.poster} alt={`Poster film ${movie.title}`} loading="lazy" className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="px-2 text-center text-sm font-bold text-[#00e054]">{movie.title}</span>
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0f1014]/80 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex items-center gap-1 text-sm font-bold text-[#00e054]"><Star className="h-4 w-4 fill-current" />{movie.rating.toFixed(1)}</span>
              </div>
            </div>
            <div className="mt-2">
              <h3 className="truncate text-sm font-semibold text-white group-hover:text-[#00e054]">{movie.title}</h3>
              <p className="text-xs text-gray-400">{movie.year}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1014] font-sans text-white">
      <nav className="sticky top-0 z-50 border-b border-[#24272d] bg-[#0f1014]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-widest">
            <span className="text-[#00e054]">●</span>SAROKA
          </Link>
          <div className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/reviews" className="text-gray-300 hover:text-white">Ulasan</Link>
            <Link href="/lists" className="text-gray-300 hover:text-white">Daftar film</Link>
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        {sections.map((section) => <MovieGrid key={section.title} {...section} />)}
      </div>
    </main>
  );
}