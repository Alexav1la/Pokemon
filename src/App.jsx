import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Home from './pages/Home';
import ListadoPokemon from './pages/ListadoPokemon';
import DetallePokemon from './pages/Detallepokemon';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listado" element={<ListadoPokemon />} />
          <Route path="/pokemon/:nombre" element={<DetallePokemon />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;