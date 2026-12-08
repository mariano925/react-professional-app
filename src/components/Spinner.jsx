import "./Spinner.css";

export default function Spinner({ label = "Cargando..." }) {
  return (
    <div className="spinner-status" role="status" aria-live="polite">
      <span className="spinner-status__icon" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
