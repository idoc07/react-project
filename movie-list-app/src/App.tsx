import { Routes, Route } from 'react-router';
import { PersonalListProvider } from './context/PersonalListContext';
import { SnacksCartProvider } from './context/SnacksCartContext';
import { Navbar } from './components/Navbar';
import { SearchPage } from './pages/SearchPage';
import { MovieDetailsPage } from './pages/MovieDetailsPage';
import { PersonalListPage } from './pages/PersonalListPage';
import { SnacksPage } from './pages/SnacksPage';
import './App.css';

export default function App() {
  return (
    <PersonalListProvider>
      <SnacksCartProvider>
        <Navbar />
        <Routes>
          <Route path='/' element={<SearchPage />} />
          <Route path='/details/:id' element={<MovieDetailsPage />} />
          <Route path='/personal-list' element={<PersonalListPage />} />
          <Route path='/snacks' element={<SnacksPage />} />
        </Routes>
      </SnacksCartProvider>
    </PersonalListProvider>
  );
}