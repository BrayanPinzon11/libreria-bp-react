import logo from '../assets/libreria-bp-logo.svg';
import './Header.css';

function Header() {
    return (
        <header>
            <img src={logo} alt="Logo" />
            <h1> Biblioteca Digital BP</h1>
        </header>
    );
}

export default Header;