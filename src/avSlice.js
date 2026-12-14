import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
    {
        img: `${import.meta.env.BASE_URL}images/projector.jpg`,
        name: "Projectors",
        cost: 200,
        quantity: 0,
    },
    {
        img: `${import.meta.env.BASE_URL}images/speaker.jpg`,
        name: "Speaker",
        cost: 35,
        quantity: 0,
    },
    {
        img: `${import.meta.env.BASE_URL}images/microphone.jpg`,
        name: "Microphones",
        cost: 45,
        quantity: 0,
    },
    {
        img: `${import.meta.env.BASE_URL}images/whiteboard.png`,
        name: "Whiteboards",
        cost: 80,
        quantity: 0,
    },
    {
        img: `${import.meta.env.BASE_URL}images/signage.jpg`,
        name: "Signage",
        cost: 80,
        quantity: 0,
    },
  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item) {
            item.quantity++;
        }
    },
    
    decrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
    
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;
