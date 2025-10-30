import "../styles/footer.scss";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        {/* Sobre a marca */}
        <div className="footer__section">
          <h3>Rewear</h3>
          <p>Moda sustentável e consciente. Roupas com estilo e respeito pelo planeta.</p>
        </div>

        {/* Links rápidos */}
        <div className="footer__section">
          <h4>Links Rápidos</h4>
          <ul>
            <li>Mulher</li>
            <li>Homem</li>
            <li>Criança</li>
            <li>Novidades</li>
            <li>Contactos</li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer__section">
          <h4>Contacto</h4>
          <ul>
            <li>Email: contacto@rewear.com</li>
            <li>Telefone: +351 912 345 678</li>
            <li>Morada: Rua da Moda 123, Porto, Portugal</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer__section">
          <h4>Newsletter</h4>
          <p>Recebe todas as novidades e promoções.</p>
          <form>
            <input type="email" placeholder="O teu email" />
            <button type="submit">Subscrever</button>
          </form>
        </div>
      </div>

      {/* Redes sociais */}
      <div className="footer__socials">
        <FaFacebookF />
        <FaInstagram />
        <FaTwitter />
        <FaLinkedinIn />
      </div>

      {/* Copyright */}
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Rewear — Moda Sustentável</p>
        <p>Feito com ❤️ por João Matos</p>
      </div>
    </footer>
  );
}
