import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container-fluid py-5" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '90vh'
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5 text-center">
                <h1 className="display-3 fw-bold text-danger mb-4">🎮 ¡Bienvenido!</h1>
                <p className="lead text-muted mb-5">Explora el mundo de los Pokémon</p>
                <Link to="/listado" className="btn btn-danger btn-lg px-5 mb-5">
                  Ver Pokédex
                </Link>

                <div className="row g-4">
                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body text-center">
                        <h5 className="text-danger">📚 Recursos</h5>
                        <p className="text-muted small">Miles de Pokémon</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body text-center">
                        <h5 className="text-danger">⚡ Habilidades</h5>
                        <p className="text-muted small">Movimientos únicos</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm">
                      <div className="card-body text-center">
                        <h5 className="text-danger">📊 Estadísticas</h5>
                        <p className="text-muted small">Datos completos</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;