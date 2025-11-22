function ErrorMessage({ mensaje }) {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">❌ Error</h4>
        <p className="mb-0">{mensaje}</p>
      </div>
    </div>
  );
}

export default ErrorMessage;