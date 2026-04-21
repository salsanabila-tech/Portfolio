function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          Designed & Built by <span className="gradient-text">Salsa Nabila</span>
        </p>
        <p className="footer-copyright">
          © {currentYear} All rights reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
