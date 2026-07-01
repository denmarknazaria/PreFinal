import { useState } from "react";

interface MenuProps {
  id: number;
  image: string;
  price: number;
  rating: number;
  name: string;
  stock: number;
  quantity: number;
  onAddToOrder: (quantity: number) => void;
  onViewDetails: () => void;
}

export default function Menu(props: MenuProps) {

  const [quantity, setQuantity] = useState(0);

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 0) setQuantity(prev => prev - 1);
  };

  const handleAddClick = () => {
    if (quantity === 0) return;
    props.onAddToOrder(quantity);
    setQuantity(0);
  };

  const isLowStock = props.stock > 0 && props.stock < 5;
  const isSoldOut = props.stock === 0;

  return (
    <div className="menu-card">
     <div className="menu-image-container" onClick={props.onViewDetails}>
        <img
          className="menu-image"
          src={props.image}
          alt={props.name}
        />
       {isSoldOut && <span className="low-stock-badge sold-out-badge">Sold Out</span>}
       {isLowStock && <span className="low-stock-badge">Low Stock</span>}
      </div>
      
      <div className="item-info">
      <h3 className="item-title" onClick={props.onViewDetails}>
          {props.name}
        </h3>
        <div className="item-details">
          <span className="item-price">₱{props.price.toLocaleString()}</span>
          <span className="item-rating">
            {props.rating}
          </span>
        </div>
        
      </div>

      <div className="item-container">
        <div className="quantity">
          <button onClick={handleDecrement} className="add-btn" aria-label="remove item" disabled={quantity === 0}>
            -
          </button>
          <span className="quantity-count">{quantity}</span>
          <button
             onClick={handleIncrement}
             className="add-btn"
             aria-label="add items"
             disabled={isSoldOut || quantity >= props.stock}
          >
          +
         </button>
        </div>
        <button onClick={handleAddClick} className="add" disabled={quantity === 0 || isSoldOut}>
         {isSoldOut ? "Sold Out" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}