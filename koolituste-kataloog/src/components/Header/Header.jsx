import logo from "../../img/image.png";
import Search from "./Search.jsx";
import "./Header.css";

function Header({ onNavigate, onSearch }) {
  return (
    <header className="header">
      <div className="header-brand">
        <img src={logo} alt="Devik Õppekeskuse logo" />
        <h2>Devik Õppekeskus</h2>
      </div>

      <nav>
        <Search onSearch={onSearch} />
        <a href="#avaleht" onClick={() => onNavigate("koolitused")}>
          Avaleht
        </a>
        <a href="#lemmikud" onClick={() => onNavigate("lemmikud")}>
          Lemmikud
        </a>
        <a href="#kontakt" onClick={() => onNavigate("kontakt")}>
          Kontakt
        </a>
      </nav>
    </header>
  );
}

export default Header;
