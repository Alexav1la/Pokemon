import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { obtenerPokemones } from '../services/api';
import PokemonCard from '../components/Pokemoncard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function ListadoPokemon() {
  const [pokemones, setPokemones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const limit = 20;

  useEffect(() => {
    const cargarPokemones = async () => {
      try {
        setLoading(true);
        const datos = await obtenerPokemones(offset, limit);
        setPokemones(datos.results);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    cargarPokemones();
  }, [offset]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage mensaje={error} />;

  const filteredPokemones = pokemones.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid py-5">
      <div className="container">
        <h1 className="display-4 fw-bold text-danger mb-4">📚 Pokédex</h1>
        
        <div className="mb-4" style={{ maxWidth: '300px' }}>
          <input 
            type="text" 
            className="form-control form-control-lg" 
            placeholder="Buscar Pokémon..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="row g-4 mb-5">
          {filteredPokemones.map((pokemon) => (
            <div key={pokemon.name} className="col-lg-3 col-md-4 col-sm-6">
              <Link to={`/pokemon/${pokemon.name}`} style={{ textDecoration: 'none' }}>
                <PokemonCard nombre={pokemon.name} />
              </Link>
            </div>
          ))}
        </div>

        <nav className="d-flex justify-content-center">
          <ul className="pagination">
            <li className={`page-item ${offset === 0 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => setOffset(Math.max(0, offset - limit))} disabled={offset === 0}>
                ← Anterior
              </button>
            </li>
            <li className="page-item active">
              <span className="page-link">Página {Math.floor(offset / limit) + 1}</span>
            </li>
            <li className="page-item">
              <button className="page-link" onClick={() => setOffset(offset + limit)}>
                Siguiente →
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default ListadoPokemon;