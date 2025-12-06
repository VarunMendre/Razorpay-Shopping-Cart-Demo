import { ShoppingCart, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

export default function CourseCard({
  id,
  name,
  price,
  image,
  setToastMessage,
}) {
  const { addToCart, isInCart, isPurchased } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(id);
    setToastMessage(`${name} added to cart!`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleVisitCourse = () => {
    navigate(`/course/${id}`);
  };

  const purchased = isPurchased(id);
  const inCart = isInCart(id);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border-2 border-transparent hover:border-indigo-500 transition-colors">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {name}
        </h3>
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            ₹{price}
          </span>
          
          {purchased ? (
            <button
              onClick={handleVisitCourse}
              className="flex cursor-pointer items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ExternalLink size={18} />
              <span>Visit Course</span>
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={inCart}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                inCart
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white"
              }`}
            >
              <ShoppingCart size={18} />
              <span>{inCart ? "In Cart" : "Add to Cart"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
