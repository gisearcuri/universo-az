import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="inicio">

        <div className="hero-content">

            <span className="hero-subtitle">
            UNA NAVIDAD ESPECIAL COMIENZA AQUÍ
            </span>

            <h2>
            La magia de la Navidad
            <br />
            está en los detalles
            </h2>

            <p>
            Descubrí nuestra colección de decoración navideña
            y transformá cada rincón de tu hogar.
            </p>

            <a href="#catalogo" className="hero-button">
            EXPLORAR CATÁLOGO
            </a>

        </div>

        <div className="hero-decoration">
            <span>✦</span>
        </div>

        </section>
    );
}

export default Hero;