import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import "../styles/navbar.scss";
import Logo from "../assets/rewearlogo.png";

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__logo">
        <Link to="/">
          <img src={Logo} alt="Rewear Logo" />
        </Link>
      </div>

      <nav className="navbar__links">
        <div className="navbar__item mulher">
          <span>Mulher 
            <IoIosArrowDown className="seta seta-baixo" />
          </span>
          <div className="mega-menu">
            <div className="mega-menu__column">
              <h4>Vestuário</h4>
              <Link to="/mulher/casacos">Casacos</Link>
              <Link to="/mulher/calcas">Calças</Link>
              <Link to="/mulher/saias">Saias</Link>
              <Link to="/mulher/tshirts">T-shirts</Link>
            </div>
            <div className="mega-menu__column">
              <h4>Calçado</h4>
              <Link to="/mulher/sapatilhas">Sapatilhas</Link>
              <Link to="/mulher/botas">Botas</Link>
              <Link to="/mulher/sandalias">Sandálias</Link>
            </div>
            <div className="mega-menu__column">
              <h4>Acessórios</h4>
              <Link to="/mulher/bolsas">Bolsas</Link>
              <Link to="/mulher/relogios">Relógios</Link>
              <Link to="/mulher/joias">Jóias</Link>
            </div>
          </div>
        </div>

        <div className="navbar__item homem">
          <span>Homem 
            <IoIosArrowDown className="seta seta-baixo" />
          </span>
          <div className="mega-menu">
            <div className="mega-menu__column">
              <h4>Roupas</h4>
              <Link to="/homem/camisolas">Camisolas</Link>
              <Link to="/homem/calcas">Calças</Link>
              <Link to="/homem/casacos">Casacos</Link>
            </div>
            <div className="mega-menu__column">
              <h4>Calçado</h4>
              <Link to="/homem/sapatilhas">Sapatilhas</Link>
              <Link to="/homem/botas">Botas</Link>
            </div>
            <div className="mega-menu__column">
              <h4>Acessórios</h4>
              <Link to="/homem/relogios">Relógios</Link>
              <Link to="/homem/oculos">Óculos</Link>
            </div>
          </div>
        </div>

        <div className="navbar__item">
          <Link to="/novidades">Novidades</Link>
        </div>
        <div className="navbar__item">
          <Link to="/contactos">Contactos</Link>
        </div>
      </nav>

      <div className="navbar__icons">
        <FaSearch className="navbar__icon" />
        <FaShoppingCart className="navbar__icon" />
        <FaUser className="navbar__icon" />
      </div>
    </header>
  );
}
