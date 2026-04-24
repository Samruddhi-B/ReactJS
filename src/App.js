import './App.css';
import MovieSearch from './Movie/Movie';
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <div>
      <MovieSearch/>
      <Analytics />
    </div>
  );
}

export default App;
