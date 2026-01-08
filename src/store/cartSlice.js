import { createSlice } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
  const storedCart = localStorage.getItem("cartItems");
  return storedCart ? JSON.parse(storedCart) : [];
};

const loadQuantityFromStorage = () => {
  const storedQty = localStorage.getItem("totalQuantity");
  return storedQty ? JSON.parse(storedQty) : 0;
};

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: loadCartFromStorage(),
    totalQuantity: loadQuantityFromStorage(),
  },
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);
      
      if (!existingItem) {
        state.items.push({ ...newItem, quantity: 1 });
      } else {
        existingItem.quantity++;
      }
      state.totalQuantity++;
      
      localStorage.setItem("cartItems", JSON.stringify(state.items));
      localStorage.setItem("totalQuantity", JSON.stringify(state.totalQuantity));
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.items = state.items.filter((item) => item.id !== id);
      }
      
      localStorage.setItem("cartItems", JSON.stringify(state.items));
      localStorage.setItem("totalQuantity", JSON.stringify(state.totalQuantity));
    },
    clearCart: (state) => {
        state.items = [];
        state.totalQuantity = 0;
        localStorage.removeItem("cartItems");
        localStorage.removeItem("totalQuantity");
    }
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;