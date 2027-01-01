export default function Notification({ message, type = 'error', onClose }) {
  if (!message) return null;
  return <div className={`notification ${type}`} role="alert"><span>{message}</span>{onClose && <button onClick={onClose} aria-label="Close notification">x</button>}</div>;
}
