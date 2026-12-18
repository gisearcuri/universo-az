import "../Components/ProductCard.css";

function ProductCard({ product, onAddToCart }) {
    const formattedPrice = new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
    }).format(product.price);

    return (
        <article className="product-card">
        <div className="product-card__image-container">
            <img
            src={product.image}
            alt={product.name}
            className="product-card__image"
            loading="lazy"
            />
        </div>

        <div className="product-card__content">
            <h3 className="product-card__title">{product.name}</h3>

            <p className="product-card__description">
            {product.description}
            </p>

            <span className="product-card__price">
            {formattedPrice}
            </span>

            <button
            className="product-card__button"
            onClick={() => onAddToCart(product)}
            >
            Agregar al carrito
            </button>
        </div>
        </article>
    );
}

export default ProductCard;