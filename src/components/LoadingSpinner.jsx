function LoadingSpinner() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="text-center">
        <div className="spinner-border text-danger mb-3" style={{ width: '50px', height: '50px' }}>
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="text-muted fs-5">Cargando datos...</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;