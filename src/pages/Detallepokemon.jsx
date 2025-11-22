import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { obtenerDetallePokemon } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function DetallePokemon() {
  const { nombre } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        setLoading(true);
        const datos = await obtenerDetallePokemon(nombre);
        setPokemon(datos);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    cargarDetalle();
  }, [nombre]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage mensaje={error} />;
  if (!pokemon) return <ErrorMessage mensaje="No encontrado" />;

  const getTypeColor = (type) => {
    const colors = {
      fire: 'danger', water: 'info', grass: 'success',
      electric: 'warning', ice: 'info', dragon: 'primary',
      dark: 'dark', steel: 'secondary', fairy: 'danger'
    };
    return colors[type] || 'secondary';
  };

  return (
    <div className="container-fluid py-5" style={{ backgroundColor: '#f8f9fa', minHeight: '90vh' }}>
      <div className="container">
        <Link to="/listado" className="btn btn-danger mb-4">← Volver</Link>

        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg">
              <div className="card-body text-center p-4">
                <img src={pokemon.sprites.other['official-artwork'].front_default} alt={pokemon.name} className="img-fluid" style={{ maxHeight: '300px' }} />
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-4">
                <h1 className="display-4 fw-bold text-danger text-uppercase mb-3">{pokemon.name}</h1>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <p className="fs-5"><strong>📏 Altura:</strong> {(pokemon.height / 10).toFixed(1)} m</p>
                  </div>
                  <div className="col-md-6">
                    <p className="fs-5"><strong>⚖️ Peso:</strong> {(pokemon.weight / 10).toFixed(1)} kg</p>
                  </div>
                </div>

                <h5 className="fw-bold mb-3">Tipos</h5>
                <div className="mb-4">
                  {pokemon.types.map((type) => (
                    <span key={type.type.name} className={`badge bg-${getTypeColor(type.type.name)} p-2 me-2 mb-2`}>
                      {type.type.name.toUpperCase()}
                    </span>
                  ))}
                </div>

                <h5 className="fw-bold mb-3">Habilidades</h5>
                <div className="mb-4">
                  {pokemon.abilities.map((ability) => (
                    <div key={ability.ability.name} className="list-group-item bg-light border-0 rounded mb-2 p-3">
                      {ability.ability.name.replace('-', ' ')}
                      {ability.is_hidden && <span className="badge bg-warning ms-2">Oculta</span>}
                    </div>
                  ))}
                </div>

                <h5 className="fw-bold mb-3">Estadísticas</h5>
                {pokemon.stats.map((stat) => (
                  <div key={stat.stat.name} className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="fw-bold text-capitalize">{stat.stat.name}</span>
                      <span className="badge bg-danger">{stat.base_stat}</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar bg-success" style={{ width: `${(stat.base_stat / 150) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetallePokemon;