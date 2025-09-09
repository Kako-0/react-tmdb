import { BrowserRouter, Route, Routes } from 'react-router';
import Home from './pages/Home';
import FavoritesMovies from './pages/movies/Favorites.movies';
import DetailsMovie from './pages/movies/Details.movies';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<FavoritesMovies />} />
        <Route path="/movie/:movieId" element={<DetailsMovie />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
