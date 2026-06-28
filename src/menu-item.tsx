import { useState } from "react";

interface MenuProps {
  image: string;
  price: number;
  rating: number;
  name: string;
  onAddToOrder: (quantity: number) => void;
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

  return (
    <div className="menu-card">
      <div className="menu-image-container">
        <img
          className="menu-image"
          src={props.image}
          alt={props.name}
        />
      </div>
      
      <div className="item-info">
        <h3 className="item-title">{props.name}</h3>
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
            −
          </button>
          <span className="quantity-count">{quantity}</span>
          <button onClick={handleIncrement} className="add-btn" aria-label="add items">
            +
          </button>
        </div>
        
        <button onClick={handleAddClick} className="add" disabled={quantity === 0}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
