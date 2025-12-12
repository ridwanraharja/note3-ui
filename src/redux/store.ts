import { configureStore } from "@reduxjs/toolkit";
import walletReducer from "@/redux/slices/walletSlice";
import notesReducer from "@/redux/slices/notesSlice";
import authReducer from "@/redux/slices/authSlice";

const store = configureStore({
  reducer: {
    wallet: walletReducer,
    notes: notesReducer,
    auth: authReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
