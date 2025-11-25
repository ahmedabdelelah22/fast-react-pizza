import { createSlice } from "@reduxjs/toolkit";

const initialState = { itemList: [ 
], showCart: false,};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
     
      const existingItem = state.itemList.find(
        (item) => item.pizzaId === action.payload.pizzaId
      );
      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.unitPrice * existingItem.quantity;
      } else {
        state.itemList.push(
        //   {
        //   name: action.payload.name,
        //   unitPrice: action.payload.unitPrice,
        //   totalPrice: action.payload.totalPrice,
        //   pizzaId: action.payload.pizzaId,
        //   quantity: 1,
        // },
        action.payload
          );
      }
    },
    removeFromCart(state, action) {
      
     
     state.itemList =   state.itemList.filter(
          (item) => item.pizzaId !== action.payload.pizzaId
        )
    },
    increaseItemQuantity(state,action){
      const findItem =  state.itemList.find(
        (item)=> item.pizzaId === action.payload.pizzaId
      )
      findItem.quantity++
       findItem.totalPrice = findItem.quantity * findItem.unitPrice;
    },
    decreadeItemQuantity(state,action){
      const findItem = state.itemList.find(
        (item) => item.pizzaId === action.payload.pizzaId
      );
      if (findItem.quantity === 1) {
        // state.itemList = state.itemList.filter(
        //   (item) => item.pizzaId != action.payload.pizzaId
        // );
        cartSlice.caseReducers.removeFromCart(state,action)
        // trickey => call one of this reducers
      } else {
        findItem.quantity--;
        findItem.totalPrice -= findItem.unitPrice;
      }

    },
    clearCart(state){
       state.itemList = [];
       console.log("clear")
},
setShowCart(state, action) {
      state.showCart = action.payload;  // expects true or false
    },
    
  },
});

export const { addToCart, removeFromCart, setShowCart  , increaseItemQuantity, decreadeItemQuantity ,clearCart} = cartSlice.actions;
export default cartSlice.reducer;

export const getCart  = (state)=> state.cart.itemList
export const getTotalQuantity = (state)=> state.cart.itemList.reduce((sum, item) => sum + item.quantity, 0);
export const getTotalPrice = (state)=> state.cart.itemList.reduce((sum, item) => sum + item.totalPrice, 0);
export const getCurrentQuantityById = (pizzaId) => (state) =>
  state.cart.itemList.find((item) => item.pizzaId === pizzaId)?.quantity ?? 0;