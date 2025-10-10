import './Footer.css';
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-info">
                    <p className="footer-title">&copy; 2025 Biblioteca Digital BP</p>
                    <p className="footer-subtitle">Creado con React + Vite · Todos los derechos reservados</p>
                </div>
                <div className="footer-contact">
                    <p>
                        <strong>Contacto:</strong>{" "}
                        <a href="mailto:contacto@biblioteca.com">contacto@biblioteca.com</a>
                    </p>
                    <p>
                        <strong>Teléfono:</strong>{" "}
                        <a href="tel:+573178521478">+57 317 852 1478</a>
                    </p>
                    <p>
                        <strong>Dirección:</strong>{" "}
                        Calle 123 # 45-67, Bogotá, Colombia
                    </p>
                    <p>
                        <strong>Horario:</strong>{" "}
                        Lunes a Viernes, 9:00 AM - 5:00 PM
                    </p>
                </div>
                <div className="footer-social">
                    <strong>Redes sociales: </strong>
                    <a
                        href="https://www.facebook.com/biblioteca.digital.bp"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="footer-icon-link"
                    >
                        <FaFacebook className="footer-icon" />
                    </a>
                    <a
                        href="https://www.instagram.com/biblioteca.digital.bp"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="footer-icon-link"
                    >
                        <FaInstagram className="footer-icon" />
                    </a>
                    <a
                        href="https://www.twitter.com/biblioteca.digital.bp"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter"
                        className="footer-icon-link"
                    >
                        <FaTwitter className="footer-icon" />
                    </a>
                    <a
                        href="/"
                        target="_self"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className="footer-icon-link"
                    >
                        <FaWhatsapp className="footer-icon" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;