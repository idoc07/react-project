import { Routes, Route } from 'react-router';
import { SearchPage } from './pages/SearchPage';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
    </Routes>
  );
}