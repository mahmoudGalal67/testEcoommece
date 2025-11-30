import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  guestItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setGuestCart: (state, action) => {
      state.guestItems = action.payload;
    },
    clearGuestCart: (state) => {
      state.guestItems = [];
    },
  },
});

export const { setGuestCart, clearGuestCart } = cartSlice.actions;
export default cartSlice.reducer;
