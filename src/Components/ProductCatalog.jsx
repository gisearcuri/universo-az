import { useState } from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";
import { useCart } from "../context/cartContext";
import "./ProductCatalog.css";

function ProductCatalog() {
    const [selectedCategory, setSelectedCategory] = useState("todos");
    const [searchTerm, setSearchTerm] = useState("");

    const { addToCart } = useCart();

    const categories = [
        { id: "todos", name: "Todos" },
        { id: "coronas", name: "Coronas" },
        { id: "accesorios", name: "Accesorios decorativos" },
        { id: "gnomos", name: "Gnomos" },
        { id: "duendes", name: "Duendes navideños" },
    ];

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
        selectedCategory === "todos" ||
        product.category === selectedCategory;

        const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (
        <section className="product-catalog" id="catalogo">
        <div className="product-catalog__header">
            <h2>Nuestros productos</h2>
            <p>Descubrí nuestra colección navideña.</p>
        </div>

        <div className="product-catalog__controls">
            <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="product-catalog__search"
            />

            <div className="product-catalog__filters">
            {categories.map((category) => (
                <button
                key={category.id}
                className={`product-catalog__filter ${
                    selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
                >
                {category.name}
                </button>
            ))}
            </div>
        </div>

        <div className="product-catalog__grid">
            {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
                <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                />
            ))
            ) : (
            <p className="product-catalog__empty">
                No encontramos productos que coincidan con tu búsqueda.
            </p>
            )}
        </div>
        </section>
    );
}

export default ProductCatalog;