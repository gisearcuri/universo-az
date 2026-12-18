import { useState } from "react";

import Navbar from "./Components/NavBar";
import Hero from "./Components/Hero";
import Categories from "./Components/Categories";
import ProductCatalog from "./Components/ProductCatalog";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";
import SobreNosotros from "./Components/SobreNosotros";
import Contacto from "./Components/Contacto";

import { CartProvider } from "./context/cartContext";

function AppContent() {
  const [currentView, setCurrentView] = useState("catalog");

  return (
    <>
      <Navbar
        onOpenCart={() => setCurrentView("cart")}
        onNavigate={setCurrentView}
      />

      <main>
        {currentView === "catalog" && (
          <>
            <Hero />
            <Categories />
            <ProductCatalog />
          </>
        )}

        {currentView === "cart" && (
          <Cart
            onContinueShopping={() => setCurrentView("catalog")}
            onCheckout={() => setCurrentView("checkout")}
          />
        )}

        {currentView === "checkout" && (
          <Checkout onBack={() => setCurrentView("cart")} />
        )}

        {currentView === "about" && <SobreNosotros />}

        {currentView === "contact" && <Contacto />}
      </main>
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
