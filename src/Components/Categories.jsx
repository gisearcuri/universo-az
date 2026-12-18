import categories from "../data/categories";
import "../Components/Categories.css";

function Categories() {
    return (
        <section className="categories-section">

        <div className="categories-heading">
            <span className="categories-subtitle">
            DESCUBRÍ NUESTRO UNIVERSO
            </span>

            <h2>Explorá nuestro universo navideño</h2>

            <p>
            Encontrá esos detalles especiales que llenan de magia
            cada rincón de tu hogar.
            </p>
        </div>

        <div className="categories-grid">

            {categories.map((category) => (

            <article className="category-card" key={category.id}>

                <div className="category-image-container">

                <img
                    src={category.image}
                    alt={category.name}
                    className="category-image"
                />

                <div className="category-overlay">

                    <h3>{category.name}</h3>

                    <p>{category.description}</p>

                    <a href="#catalogo" className="category-button">
                    VER PRODUCTOS
                    </a>

                </div>

                </div>

            </article>

            ))}

        </div>

        </section>
    );
}

export default Categories;