import { Routes, Route } from 'react-router';
import { Navbar } from './components/Navbar';
import { SearchPage } from './pages/SearchPage';
import { MovieDetailsPage } from './pages/MovieDetailsPage';
import { PersonalListPage } from './pages/PersonalListPage';
import './App.css';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<SearchPage />} />
        <Route path='/details/:id' element={<MovieDetailsPage />} />
        <Route path='/personal-list' element={<PersonalListPage />} />
      </Routes>
    </>
  );
}