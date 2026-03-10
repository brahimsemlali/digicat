const LoadingState = ({ label = 'Chargement...' }: { label?: string }) => {
  return (
    <div className="state-container" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
};

export default LoadingState;
