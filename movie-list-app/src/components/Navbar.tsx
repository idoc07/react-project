import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router';
import { usePersonalList } from '../context/PersonalListContext';
import { useSnacksCart } from '../context/SnacksCartContext';
import './Navbar.css';

export function Navbar() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { personalList } = usePersonalList();
  const { totalItemsCount } = useSnacksCart();

  const urlQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/');
    }
  };

  return (
    <header className='navbar'>
      <div className='navbar-left'>
        <button
          type='button'
          className='brand-button'
          onClick={() => navigate('/')}
        >
          🎬 MovieList
        </button>

        <form className='search-movie' onSubmit={handleSearch}>
          <input
            className='search-movie-input'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search for a movie...'
          />
          <button className='search-movie-button' type='submit'>
            Search
          </button>
        </form>
      </div>

      <nav className='navbar-links'>
        <button
          type='button'
          className={`nav-button ${location.pathname === '/snacks' ? 'active' : ''}`}
          onClick={() => navigate('/snacks')}
        >
          🍿 Popcorn & Drinks {totalItemsCount > 0 && `(${totalItemsCount})`}
        </button>

        <button
          type='button'
          className={`nav-button ${location.pathname === '/personal-list' ? 'active' : ''}`}
          onClick={() => navigate('/personal-list')}
        >
          Your personal list ({personalList.length})
        </button>
      </nav>
    </header>
  );
}