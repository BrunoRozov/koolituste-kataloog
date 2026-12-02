import logo from "../../img/image.png";
import Search from "./Search.jsx";
import useLemmikud from "../../context/useLemmikud.js";
import "./Header.css";

function Header({ onNavigate, onSearch }) {
  const { lemmikud } = useLemmikud();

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
          <span className="favorites-count" aria-label={`${lemmikud.length} lemmikut`}>
            {lemmikud.length}
          </span>
        </a>
        <a href="#kontakt" onClick={() => onNavigate("kontakt")}>
          Kontakt
        </a>
      </nav>
    </header>
  );
}

export default Header;
