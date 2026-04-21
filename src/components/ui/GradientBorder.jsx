function GradientBorder({ children, className = '' }) {
  return (
    <div className={`gradient-border-wrapper ${className}`}>
      <div className="gradient-border-bg"></div>
      <div className="gradient-border-content">
        {children}
      </div>
    </div>
  );
}

export default GradientBorder;
