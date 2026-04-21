function ShinyButton({ children, onClick, className = '' }) {
  return (
    <button className={`shiny-button ${className}`} onClick={onClick}>
      <span className="shiny-button-content">{children}</span>
      <span className="shiny-button-shine"></span>
    </button>
  );
}

export default ShinyButton;
