import { useState } from "react";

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

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToOrder: (quantity: number) => void;
}

export default function ProductDetail(props: ProductDetailProps) {
  const [quantity, setQuantity] = useState(0);

  const isLowStock = props.product.quantity > 0 && props.product.quantity < 5;
  const isSoldOut = props.product.quantity === 0;

  const handleAddClick = () => {
    if (quantity === 0) return;
    props.onAddToOrder(quantity);
    setQuantity(0);
  };

  return (
    <div className="app-layout">
      <header className="shop-header">
        <h1 className="shop-title">LeShoes Shop</h1>
      </header>

      <div className="product-detail-page">
        <button onClick={props.onBack} className="back-btn">← Back to Shop</button>

        <div className="product-detail-content">
          <div className="detail-image-container">
            <img
              src={props.product.image}
              alt={props.product.name}
              className="detail-image"
            />
          </div>

          <div className="detail-info">
            <h2 className="detail-title">{props.product.name}</h2>
            <p className="detail-category">Category: {props.product.category}</p>
            <p className="detail-rating">Rating: {props.product.rating}</p>
            <p className="detail-price">₱{props.product.price.toLocaleString()}</p>

            {isSoldOut ? (
             <p className="low-stock-text">✕ Sold Out</p>
              ) : isLowStock ? (
             <p className="low-stock-text">Low Stock: only {props.product.quantity} left</p>
              ) : (
             <p className="stock-text">In Stock: {props.product.quantity}</p>
            )}

            <p className="detail-description">{props.product.description}</p>
            <p className="detail-specs"><strong>Specs:</strong> {props.product.specs}</p>

            <div className="quantity">
              <button
                onClick={() => setQuantity(prev => Math.max(0, prev - 1))}
                className="add-btn"
                disabled={quantity === 0}
              >
                -
              </button>
              <span className="quantity-count">{quantity}</span>
              <button
                onClick={() => setQuantity(prev => prev + 1)}
                className="add-btn"
              >
                +   
              </button>
            </div>

            <button onClick={handleAddClick} className="add" disabled={quantity === 0}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}