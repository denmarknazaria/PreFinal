import { useState } from "react";

interface NewProduct {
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

interface AddProductFormProps {
  onAddProduct: (product: NewProduct) => void;
  onClose: () => void;
}

export default function AddProductForm(props: AddProductFormProps) {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Men");
  const [description, setDescription] = useState("");
  const [specs, setSpecs] = useState("");
  const [rating, setRating] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!image || !name || !category || !description || !specs || !rating || !price || !quantity) {
      setError("Please fill in all fields before submitting.");
      return;
    }

    const newProduct: NewProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      rating: Number(rating),
      image,
      category,
      description,
      specs,
      quantity: Number(quantity),
    };

    props.onAddProduct(newProduct);
    setError("");
    props.onClose();
  };

  return (
    <div className="cart-modal-overlay" onClick={props.onClose}>
      <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-modal-header">
          <h2 className="sidebar-title">Add New Product</h2>
          <button className="close-modal-btn" onClick={props.onClose} aria-label="Close">✕</button>
        </div>

        <div className="add-product-form">
          {error && <p className="form-error">{error}</p>}

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="form-input"
          />
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
          />
          <select
           aria-label="Category"
           value={category}
           onChange={(e) => setCategory(e.target.value)}
           className="form-input"
           > 
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-input"
          />
          <textarea
            placeholder="Specification"
            value={specs}
            onChange={(e) => setSpecs(e.target.value)}
            className="form-input"
          />
          <input
            type="number"
            placeholder="Rating (0-5)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="form-input"
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="form-input"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="form-input"
          />

         <button onClick={handleSubmit} className="submit-product-btn">Add Product</button>
        </div>
      </div>
    </div>
  );
}