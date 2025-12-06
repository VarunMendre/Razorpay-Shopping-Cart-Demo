import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    // Load cart from localStorage on initial render
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [purchasedCourses, setPurchasedCourses] = useState([]);

  // Fetch purchased courses on mount
  useEffect(() => {
    fetchPurchasedCourses();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const fetchPurchasedCourses = async () => {
    try {
      const response = await fetch("http://localhost:4000/purchased-courses");
      if (response.ok) {
        const data = await response.json();
        setPurchasedCourses(data.purchasedCourseIds || []);
      }
    } catch (error) {
      console.error("Error fetching purchased courses:", error);
    }
  };

  const addToCart = (courseId) => {
    if (!cartItems.includes(courseId)) {
      setCartItems([...cartItems, courseId]);
    }
  };

  const removeFromCart = (courseId) => {
    setCartItems(cartItems.filter((id) => id !== courseId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const isInCart = (courseId) => {
    return cartItems.includes(courseId);
  };

  const isPurchased = (courseId) => {
    return purchasedCourses.includes(courseId);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        isPurchased,
        fetchPurchasedCourses,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
