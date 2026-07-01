import { useState } from "react";
import Menu from "./menu-item";
import ProductDetail from "./product-details";
import AddProductForm from "./add-product-form";
import { PRODUCTS, CATEGORIES } from "./item-image";
import "./App.css";

interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  description: string;
  specs: string;
  quantity: number;
}

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image: string;
}

function App() {
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(product => product.category === selectedCategory);

    const handleAddToOrder = (id: number, name: string, price: number, image: string, quantity: number) => {
      setOrders(prevOrders => {
        const existing = prevOrders.find(item => item.name === name);
        if (existing) {
          return prevOrders.map(item =>
            item.name === name ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prevOrders, { name, price, image, quantity }];
      });

      setProducts(prevProducts =>
        prevProducts.map(product =>
          product.id === id
            ? { ...product, quantity: Math.max(0, product.quantity - quantity) }
            : product
        )
      );
    };
  const handleUpdateQuantity = (name: string, delta: number) => {
    setOrders(prevOrders =>
      prevOrders
        .map(item => item.name === name ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    );
  };

  const handleRemoveItem = (name: string) => {
    setOrders(prevOrders => prevOrders.filter(item => item.name !== name));
  };

  const handleClearOrder = () => {
    setOrders([]);
    setIsCartOpen(false);
  }

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const totalItems = orders.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = orders.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee = 50;
  const totalPrice = subtotal + shippingFee;

  if (selectedProduct) {
    return (
      <ProductDetail
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
        onAddToOrder={(qty) =>
          handleAddToOrder(selectedProduct.id, selectedProduct.name, selectedProduct.price, selectedProduct.image, qty)
        }
      />
    );
  }

  return (
    <div className="app-layout">
       <header className="shop-header">
         <h1 className="shop-title">LeShoes Shop</h1>
      </header>
      
      <div className="main-content">
        <main className="menu-section">
            <div className="category-dropdown-container">
              <label htmlFor="category-select" className="dropdown-label">Category</label>
              <div className="select-wrapper">
          
                <select
                  id="category-select"
                  className="category-select-dropdown"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {CATEGORIES.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <div
                    className={`order-tracker-badge ${totalItems === 0 ? "disabled" : "clickable"}`}
                     onClick={() => totalItems > 0 && setIsCartOpen(true)}
                     role="button"
                     aria-disabled={totalItems === 0}>
              
                   <span className="tracker-text">
                    {totalItems === 0 ? "Cart" : `${totalItems} items | ₱${totalPrice.toLocaleString()}`}
                   </span>
                </div>
                <button className="add-product-btn" onClick={() => setIsAddFormOpen(true)}>
                     + Add Product
                  </button>
      
              </div>
            
          </div>

  
          <div className="menu">
            {filteredProducts.map(product => (
              <Menu
                key={product.id}
                id={product.id}
                image={product.image}
                price={product.price}
                rating={product.rating}
                name={product.name}
                stock={product.quantity}
                quantity={product.quantity}
                onAddToOrder={(qty) => handleAddToOrder(product.id, product.name, product.price, product.image, qty)}
                onViewDetails={() => setSelectedProduct(product)}
              />
            ))}
          </div>
          
        </main>
      </div>

      {isCartOpen && orders.length > 0 && (
        <div className="cart-modal-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="cart-modal-header">
              <h2 className="sidebar-title">Your Order</h2>
              <button className="close-modal-btn" onClick={() => setIsCartOpen(false)} aria-label="Close">
                ✕
              </button>
            </div>

            <div className="order-list-container">
              <div className="order-items-list">
                {orders.map(item => (
                  <div key={item.name} className="order-item-card">
                    <img src={item.image} alt={item.name} className="order-item-thumb" />
                    <div className="order-item-details">
                      <div className="order-item-header">
                        <span className="order-item-name">{item.name}</span>
                        <button onClick={() => handleRemoveItem(item.name)} className="item-remove-btn" title="Remove item">
                          ✕
                        </button>
                      </div>
                      <div className="order-item-pricing">
                        <span className="order-item-subtotal">₱{(item.price * item.quantity).toLocaleString()}</span>
                        <div className="order-item-controls">
                          <button onClick={() => handleUpdateQuantity(item.name, -1)} className="order-qty-btn">-</button>
                          <span className="order-qty-val">{item.quantity}</span>
                          <button onClick={() => handleUpdateQuantity(item.name, 1)} className="order-qty-btn">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-order">
                <div className="summary-row">
                  <span>Total Items</span>
                  <span className="summary-val">{totalItems}</span>
                </div>

                <div className="summary-row">
                 <span>Subtotal</span>
                 <span>₱{subtotal.toLocaleString()}</span>
                 </div>
             
                <div className="summary-row">
                  <span>Shipping Fee</span>
                  <span>₱{shippingFee}</span>
                </div>
                <div className="summary-row total-price">
                  <span>Total Price</span>
                  <span className="summary-val">₱{totalPrice.toLocaleString()}</span>
                </div>
                <div className="summary-actions">
                  <button onClick={handleClearOrder} className="clear-btn">Cancel Order</button>
                  <button onClick={() => alert(`Order successful!`)} className="checkout-btn">
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {isAddFormOpen && (
      <AddProductForm
      onAddProduct={handleAddProduct}
      onClose={() => setIsAddFormOpen(false)}
       />
)}
    </div>

  );
}

export default App;