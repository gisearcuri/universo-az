import { useCart } from "../context/cartContext";
import "./NavBar.css";

function Navbar({ onOpenCart, onNavigate }) {
    const { totalItems } = useCart();

    const showCatalog = (event) => {
        event.preventDefault();
        onNavigate("catalog");
    };

    const showAbout = (event) => {
        event.preventDefault();
        onNavigate("about");
    };

    const showContact = (event) => {
        event.preventDefault();
        onNavigate("contact");
    };

    return (
        <>
        <div className="navbar__announcement">
            ENVÍOS GRATIS EN ZONA NORTE A PARTIR DE $50.000
        </div>

        <nav className="navbar">
            <a href="#inicio" className="navbar__logo" onClick={showCatalog}>
            Universo <span>AZ</span>
            </a>

            <div className="navbar__links">
            <a href="#inicio" onClick={showCatalog}>Inicio</a>
            <a href="#catalogo" onClick={showCatalog}>Productos</a>
            <a href="#nosotros" onClick={showAbout}>Nosotros</a>
            <a href="#contacto" onClick={showContact}>Contacto</a>
            </div>

            <button className="navbar__cart" onClick={onOpenCart} aria-label="Abrir carrito" >
                🛒
                <span className="navbar__cart-count">
                    {totalItems}
                </span>
            </button>

            <span className="navbar__credit">
            Desarrollado por ALGIMA
            </span>
        </nav>
        </>
    );
}

export default Navbar;
