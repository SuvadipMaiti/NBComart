import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import productReducer from "./slices/productSlice";
import productReviewReducer from "./slices/productReviewSlice";
import productVariantReducer from "./slices/productVariantSlice";
import shopReducer from "./slices/shopSlice";
import categoryReducer from "./slices/categorySlice";
import sliderReducer from "./slices/sliderSlice";
import deliveryLocationReducer from "./slices/deliveryLocationSlice";
import cartReducer from "./slices/cartSlice";
import checkoutReducer from "./slices/checkoutSlice";
import orderReducer from "./slices/orderSlice";
import chatReducer from "./slices/chatSlice";
import jokeReducer from "./slices/jokeSlice";
import jobReducer from "./slices/jobSlice";
import toolReducer from "./slices/toolSlice";
import notificationReducer from "./slices/notificationSlice";
import backupReducer from "./slices/backupSlice";

export const store = configureStore({
  reducer: {
    authReducer: authReducer,
    productReducer: productReducer,
    productReviewReducer: productReviewReducer,
    productVariantReducer: productVariantReducer,
    shopReducer: shopReducer,
    categoryReducer: categoryReducer,
    sliderReducer: sliderReducer,
    deliveryLocationReducer: deliveryLocationReducer,
    cartReducer: cartReducer,
    checkoutReducer: checkoutReducer,
    orderReducer: orderReducer,
    chatReducer: chatReducer,
    jokeReducer: jokeReducer,
    jobReducer: jobReducer,
    toolReducer: toolReducer,
    notificationReducer: notificationReducer,
    backupReducer: backupReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;