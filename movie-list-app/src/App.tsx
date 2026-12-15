import { useState } from 'react'
import type { Movie, Review } from './types/movie'
import { searchMovies, getMovieReviews, IMAGE_BASE_URL } from './services/tmdb'
import { useWatchlist } from './hooks/useWatchlist'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [selectedReviews, setSelectedReviews] = useState<Review[]>([]);
  const { watchlist, addMovie, removeMovie, rateMovie } = useWatchlist();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const movies = await searchMovies(query);
    setResults(movies);
  };

  const handleViewReviews = async (movieId: number) => {
    const reviews = await getMovieReviews(movieId);
    setSelectedReviews(reviews);
  };

  return (
    <div dir="rtl" style={{ padding: '20px' }}>
      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חפש סרט..."
        />
        <button type="submit">חיפוש</button>
      </form>

      <h2>תוצאות חיפוש</h2>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {results.map((movie) => (
          <div key={movie.id} style={{ width: '200px' }}>
            {movie.poster_path && (
              <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} width="100%" />
            )}
            <h4>{movie.title}</h4>
            <button onClick={() => addMovie(movie)}>+ לרשימה שלי</button>
            <button onClick={() => handleViewReviews(movie.id)}>ביקורות</button>
          </div>
        ))}
      </div>

      <h2>הרשימה האישית שלי ({watchlist.length})</h2>
      {watchlist.map((movie) => (
        <div key={movie.id}>
          <span>{movie.title} | הדירוג שלי: {movie.userRating ?? 'טרם דורג'} </span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} onClick={() => rateMovie(movie.id, star)}>
              {star}★
            </button>
          ))}
          <button onClick={() => removeMovie(movie.id)}>הסר</button>
        </div>
      ))}

      {selectedReviews.length > 0 && (
        <div>
          <h3>ביקורות</h3>
          {selectedReviews.map((rev) => (
            <p key={rev.id}><strong>{rev.author}:</strong> {rev.content.slice(0, 200)}...</p>
          ))}
        </div>
      )}
    </div>
  );

  // const [count, setCount] = useState(0)

  // return (
  //   <>
  //     <div>
  //       <a href="https://vite.dev" target="_blank">
  //         <img src={viteLogo} className="logo" alt="Vite logo" />
  //       </a>
  //       <a href="https://react.dev" target="_blank">
  //         <img src={reactLogo} className="logo react" alt="React logo" />
  //       </a>
  //     </div>
  //     <h1>Vite + React</h1>
  //     <div className="card">
  //       <button onClick={() => setCount((count) => count + 1)}>
  //         count is {count}
  //       </button>
  //       <p>
  //         Edit <code>src/App.tsx</code> and save to test HMR
  //       </p>
  //     </div>
  //     <p className="read-the-docs">
  //       Click on the Vite and React logos to learn more
  //     </p>
  //   </>
  // )
}