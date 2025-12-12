import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { WalletState } from "@/types/wallet";

const initialState: WalletState = {
  address: null,
  chainId: null,
  isConnected: false,
};

const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    setWallet: (
      state,
      action: PayloadAction<{ address: `0x${string}`; chainId: number }>
    ) => {
      state.address = action.payload.address;
      state.chainId = action.payload.chainId;
      state.isConnected = true;
    },
    clearWallet: (state) => {
      state.address = null;
      state.chainId = null;
      state.isConnected = false;
    },
    setChainId: (state, action: PayloadAction<number>) => {
      state.chainId = action.payload;
    },
  },
});

export const { setWallet, clearWallet, setChainId } = walletSlice.actions;
export default walletSlice.reducer;
