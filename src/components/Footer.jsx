import "../css/footer.css"

function Footer({ t }) {
  return (
    <footer className="footer">
      <a href="#home" className="brand">
        ILYAS<span>SAPUTRA</span>
      </a>

      <p>{t.footer.note}</p>

      <span>© 2026 ILYAS SAPUTRA</span>
    </footer>
  );
}

export default Footer;
