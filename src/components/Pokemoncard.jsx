function PokemonCard({ nombre }) {
  return (
    <div className="card h-100 shadow-sm border-0" 
         style={{ cursor: 'pointer' }}
         onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
         onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div className="card-body text-center">
        <img 
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${nombre.padStart(3, '0')}.png`}
          alt={nombre}
          className="img-fluid mb-3"
          style={{ maxHeight: '120px', objectFit: 'contain' }}
        />
        <h5 className="card-title fw-bold text-capitalize text-danger">
          {nombre}
        </h5>
      </div>
    </div>
  );
}

export default PokemonCard;