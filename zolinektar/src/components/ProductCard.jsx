import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ id, image, title, description, price, discount }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const finalPrice = discount ? price - (price * discount) / 100 : price;

  const handleAdd = () => {
    addToCart(
      { id, name: title, image, description, price, discount },
      quantity
    );
    setQuantity(1);
  };

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition duration-300">
      <img src={image} alt={title} className="w-full h-48 object-contain bg-white" />
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-3">{description}</p>

        {discount ? (
          <div className="mb-3">
            <p className="line-through text-gray-500">{price} Ft</p>
            <p className="font-bold text-green-800">
              {finalPrice} Ft ({discount}% kedvezmény)
            </p>
          </div>
        ) : (
          <p className="font-bold text-green-800 mb-3">{price} Ft</p>
        )}

        <div className="flex items-center gap-2 mt-2">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="border rounded p-1 w-16"
          />
          <button
            onClick={handleAdd}
            className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium hover:bg-yellow-600"
          >
            Kosárba
          </button>
        </div>
      </div>
    </div>
  );
}

