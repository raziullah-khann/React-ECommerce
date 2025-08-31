import { createSlice } from "@reduxjs/toolkit";

//initial State
const initialState = JSON.parse(localStorage.getItem("cart")) ?? [];
//reducer function
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //every method will then automaticaaly receive the latest state.
    // addToCart(state, action) {
    //     state.push(action.payload)
    // },
    addToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.find((item) => item.id === newItem.id);

      if (existingItem) {
        // If item already exists, increment the quantity
        existingItem.quantity += 1;
      } else {
        // If item doesn't exist, add it to the cart
        state.push({ ...newItem, quantity: 1 });
      }
    },
  
    deleteFromCart(state, action) {
      return state.filter((item) => item.id !== action.payload.id);
    },

    incrementQuantity(state, action) {
      const { id } = action.payload;
      const existingItem = state.find((item) => item.id === id);

      if (existingItem) {
        // If item exists, increment the quantity
        existingItem.quantity += 1;
      }
    },

    decrementQuantity(state, action) {
      const { id } = action.payload;
      const existingItem = state.find((item) => item.id === id);

      if (existingItem && existingItem.quantity > 1) {
        // If item exists and quantity is greater than 1, decrement the quantity
        existingItem.quantity -= 1;
      }
    },
  },
});

export const {
  addToCart,
  deleteFromCart,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;
export default cartSlice.reducer;
