
import "../styles/ErrorMessage.css";

function ErrorMessage({ message }) {
  return (
    <div className="error-message">
      <h3>Oops! Something went wrong.</h3>
      <p>{message || "Unable to load data. Please try again."}</p>
    </div>
  );
}

export default ErrorMessage;
