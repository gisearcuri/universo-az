import { useState } from "react";
import { useCart } from "../context/cartContext";
import "./Checkout.css";

const WHATSAPP_NUMBER = "5491169707602";

    function Checkout({ onBack }) {
    const { cartItems, totalPrice } = useCart();

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        locality: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
        ...previous,
        [name]: value,
        }));
    };

    const formatPrice = (price) =>
        new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
        }).format(price);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (cartItems.length === 0) {
        alert("Tu carrito está vacío.");
        return;
        }

        const productsMessage = cartItems
        .map(
            (item) =>
            `• ${item.name}\n  Cantidad: ${item.quantity}\n  Precio: ${formatPrice(item.price * item.quantity)}`
        )
        .join("\n\n");

        const message = `
    ¡Hola! Quiero realizar un pedido en Universo AZ.

    DATOS DEL CLIENTE
    Nombre: ${formData.name}
    Teléfono: ${formData.phone}
    Localidad: ${formData.locality}

    PRODUCTOS
    ${productsMessage}

    TOTAL: ${formatPrice(totalPrice)}

    Quedo a la espera de la confirmación del pedido. ¡Gracias!
    `;

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    return (
        <section className="checkout">
        <div className="checkout__container">
            <h1>Finalizar compra</h1>

            <p className="checkout__subtitle">
            Completá tus datos para enviar tu pedido.
            </p>

            <div className="checkout__content">
            <form className="checkout__form" onSubmit={handleSubmit}>
                <h2>Datos de contacto</h2>

                <label htmlFor="name">Nombre completo</label>
                <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                required
                />

                <label htmlFor="phone">Teléfono de contacto</label>
                <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Tu número de teléfono"
                required
                />

                <label htmlFor="locality">Localidad</label>
                <input
                id="locality"
                name="locality"
                type="text"
                value={formData.locality}
                onChange={handleChange}
                placeholder="Ej.: Tigre"
                required
                />

                <button type="submit" className="checkout__submit">
                Enviar pedido por WhatsApp
                </button>

                <button
                type="button"
                className="checkout__back"
                onClick={onBack}
                >
                Volver al carrito
                </button>
            </form>

            <aside className="checkout__summary">
                <h2>Resumen del pedido</h2>

                {cartItems.map((item) => (
                <div className="checkout__product" key={item.id}>
                    <span>
                    {item.name} × {item.quantity}
                    </span>

                    <strong>
                    {formatPrice(item.price * item.quantity)}
                    </strong>
                </div>
                ))}

                <div className="checkout__total">
                <span>Total</span>
                <strong>{formatPrice(totalPrice)}</strong>
                </div>
            </aside>
            </div>
        </div>
        </section>
    );
}

export default Checkout;