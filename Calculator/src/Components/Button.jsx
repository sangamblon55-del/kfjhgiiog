function Button({ value, onClick, className = "" }) {
  return (
    <button
      className={`calculator-button ${className}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

export default Button;