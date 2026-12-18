import { useCart } from "../context/cartContext";
import "./Cart.css";

function Cart({ onContinueShopping, onCheckout }) {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalPrice,
    } = useCart();

    const formatPrice = (price) =>
        new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
        }).format(price);

    return (
        <section className="cart-page">
        <div className="cart-container">
            <h1>Tu carrito</h1>
            <p className="cart-subtitle">
            Revisá tus productos antes de continuar.
            </p>

            {cartItems.length === 0 ? (
            <div className="cart-empty">
                <span className="cart-empty__icon">🛒</span>
                <h2>Tu carrito está vacío</h2>
                <p>Descubrí nuestros productos navideños.</p>
                <button
                className="cart-button"
                onClick={onContinueShopping}
                >
                Ver productos
                </button>
            </div>
            ) : (
            <div className="cart-content">
                <div className="cart-products">
                {cartItems.map((item) => (
                    <article className="cart-item" key={item.id}>
                    <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item__image"
                    />

                    <div className="cart-item__info">
                        <h3>{item.name}</h3>
                        <p>{formatPrice(item.price)}</p>

                        <div className="cart-item__quantity">
                        <button
                            onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label="Disminuir cantidad"
                        >
                            −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                            onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Aumentar cantidad"
                        >
                            +
                        </button>
                        </div>
                    </div>

                    <div className="cart-item__actions">
                        <strong>
                        {formatPrice(item.price * item.quantity)}
                        </strong>

                        <button
                        className="cart-item__remove"
                        onClick={() => removeFromCart(item.id)}
                        >
                        Eliminar
                        </button>
                    </div>
                    </article>
                ))}

                <button
                    className="cart-clear"
                    onClick={clearCart}
                >
                    Vaciar carrito
                </button>
                </div>

                <aside className="cart-summary">
                <h2>Resumen de compra</h2>

                <div className="cart-summary__row">
                    <span>Productos</span>
                    <span>{cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                    )}</span>
                </div>

                <div className="cart-summary__row cart-summary__total">
                    <span>Total</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                </div>

                <button
                    className="cart-checkout"
                    onClick={onCheckout}
                    >
                    Continuar compra
                </button>
                </aside>
            </div>
            )}
        </div>
        </section>
    );
}

export default Cart;