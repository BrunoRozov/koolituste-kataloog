import logo from "../../img/image.png";
import "./Header.css";

function Header({ onNavigate }) {
  return (
    <header className="header">
      <div className="header-brand">
        <img src={logo} alt="Devik Õppekeskuse logo" />
        <h2>Devik Õppekeskus</h2>
      </div>

      <nav>
        <a href="#avaleht" onClick={() => onNavigate("koolitused")}>
          Avaleht
        </a>
        <a href="#koolitused" onClick={() => onNavigate("koolitused")}>
          Koolitused
        </a>
        <a href="#kontakt" onClick={() => onNavigate("kontakt")}>
          Kontakt
        </a>
      </nav>
    </header>
  );
}

export default Header;
