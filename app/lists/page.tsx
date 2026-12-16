import Link from "next/link";
import { ArrowLeft, ListVideo, Star } from "lucide-react";
import { trendingMovies, asianMovies } from "@/lib/data";

const lists = [
  { title: "Pilihan Populer", description: "Film populer dari koleksi Saroka.", movies: trendingMovies.slice(0, 10) },
  { title: "Asian Cinema", description: "Pilihan film Asia dari katalog.", movies: asianMovies },
];

export default function ListsPage() {
  return (
    <main className="min-h-screen bg-[#0f1014] p-4 font-sans text-white md:p-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="mb-8 flex items-center gap-2 font-semibold text-[#00e054] hover:underline"><ArrowLeft className="h-4 w-4" />Kembali ke Beranda</Link>
        <h1 className="mb-8 border-b border-[#24272d] pb-4 text-3xl font-bold">Daftar Film</h1>
        <div className="space-y-10">
          {lists.map((list) => (
            <section key={list.title}>
              <div className="mb-4 flex items-center gap-3"><ListVideo className="h-7 w-7 text-[#00e054]" /><div><h2 className="text-xl font-bold">{list.title}</h2><p className="text-sm text-gray-400">{list.description}</p></div></div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {list.movies.map((movie) => (
                  <Link key={movie.id} href={`/movie/${movie.id}`} className="group rounded-lg border border-[#24272d] bg-[#1b1e23] p-2 hover:border-[#00e054]">
                    <img src={movie.poster} alt={`Poster film ${movie.title}`} loading="lazy" className="aspect-[2/3] w-full rounded object-cover" />
                    <h3 className="mt-2 truncate text-sm font-semibold group-hover:text-[#00e054]">{movie.title}</h3>
                    <p className="flex items-center gap-1 text-xs text-gray-400"><Star className="h-3 w-3 fill-[#00e054] text-[#00e054]" />{movie.rating.toFixed(1)} · {movie.year}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}